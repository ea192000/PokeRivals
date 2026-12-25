// Linux only (lib.rs adds it): WebKitGTK comes without WebRTC in most distributions, so RTCPeerConnection is the
// program's own (rtc.rs). Also where WebKitGTK has one: every Linux connects with the same, tested one.
// Only what the game uses: data channels with text, offer and answer with every candidate already in the SDP
// (iceGatheringState is "complete" as soon as the description is set), connectionState and close.
(function () {
  if (!window.__TAURI_INTERNALS__) return;
  var call = function (cmd, args) { return window.__TAURI_INTERNALS__.invoke(cmd, args || {}); };
  var quiet = function () { /* closed */ };

  function Target() { this._on = {}; }
  Target.prototype.addEventListener = function (type, f) { (this._on[type] = this._on[type] || []).push(f); };
  Target.prototype.removeEventListener = function (type, f) {
    var list = this._on[type] || [];
    var i = list.indexOf(f);
    if (i >= 0) list.splice(i, 1);
  };
  Target.prototype._fire = function (type, ev) {
    ev = ev || {};
    ev.type = type;
    ev.target = this;
    var handlers = [this["on" + type]].concat(this._on[type] || []);
    for (var i = 0; i < handlers.length; i++) {
      if (typeof handlers[i] !== "function") continue;
      try { handlers[i].call(this, ev); } catch (e) { setTimeout(function () { throw e; }, 0); }
    }
  };

  // ready: resolves once the program knows the channel (its number in ch). What is sent goes in order.
  function Channel(pc, label, ready) {
    Target.call(this);
    this.label = label;
    this.readyState = "connecting";
    this._pc = pc;
    this._ch = null;
    this._queue = ready;
  }
  Channel.prototype = Object.create(Target.prototype);
  Channel.prototype._then = function (f) { var self = this; this._queue = this._queue.then(function () { return f(self); }).catch(quiet); };
  Channel.prototype.send = function (data) {
    if (this.readyState !== "open") throw new DOMException("The channel is not open", "InvalidStateError");
    var text = String(data);
    this._then(function (c) { return call("rtc_send", { id: c._pc._id, ch: c._ch, data: text }); });
  };
  Channel.prototype.close = function () {
    if (this.readyState === "closed" || this.readyState === "closing") return;
    this.readyState = "closing";
    this._then(function (c) { return call("rtc_close_channel", { id: c._pc._id, ch: c._ch }); });
  };

  function PeerConnection(config) {
    Target.call(this);
    var self = this;
    this.connectionState = "new";
    this.iceGatheringState = "new";
    this.localDescription = null;
    this.remoteDescription = null;
    this.currentRemoteDescription = null;
    this._id = null;
    this._closed = false;
    this._channels = {};
    var ice = ((config && config.iceServers) || []).map(function (s) {
      return { urls: [].concat(s.urls), username: s.username || null, credential: s.credential || null };
    });
    var made = call("rtc_new", { ice: ice }).then(function (id) {
      self._id = id;
      if (self._closed) { call("rtc_close", { id: id }).catch(quiet); throw new Error("closed"); }
      self._poll();
    });
    this._queue = made;
  }
  PeerConnection.prototype = Object.create(Target.prototype);

  // Runs after what was asked before; the promise fails if f fails
  PeerConnection.prototype._then = function (f) {
    var p = this._queue.then(f);
    this._queue = p.catch(quiet);
    return p;
  };

  PeerConnection.prototype._poll = function () {
    var self = this;
    call("rtc_events", { id: this._id }).then(function (list) {
      if (!list || self._closed) return;
      list.forEach(function (e) { self._event(e); });
      self._poll();
    }, quiet);
  };

  PeerConnection.prototype._event = function (e) {
    if (e.t === "state") {
      this.connectionState = e.state;
      this._fire("connectionstatechange");
      return;
    }
    if (e.t === "channel") {
      var made = new Channel(this, e.label, Promise.resolve());
      made._ch = e.ch;
      this._channels[e.ch] = made;
      this._fire("datachannel", { channel: made });
      return;
    }
    var c = this._channels[e.ch];
    if (!c) return;
    if (e.t === "open") {
      if (c.readyState !== "connecting") return;
      c.readyState = "open";
      c._fire("open");
    } else if (e.t === "message") {
      if (c.readyState === "open") c._fire("message", { data: e.data });
    } else if (e.t === "close") {
      if (c.readyState === "closed") return;
      c.readyState = "closed";
      c._fire("close");
    }
  };

  PeerConnection.prototype.createDataChannel = function (label, options) {
    var self = this;
    var ordered = !(options && options.ordered === false);
    var c;
    var ready = this._then(function () {
      return call("rtc_channel", { id: self._id, label: String(label), ordered: ordered });
    }).then(function (ch) { c._ch = ch; self._channels[ch] = c; });
    c = new Channel(this, String(label), ready);
    return c;
  };

  PeerConnection.prototype._local = function (cmd, type) {
    var self = this;
    return this._then(function () { return call(cmd, { id: self._id }); }).then(function (sdp) { return { type: type, sdp: sdp }; });
  };
  PeerConnection.prototype.createOffer = function () { return this._local("rtc_offer", "offer"); };
  PeerConnection.prototype.createAnswer = function () { return this._local("rtc_answer", "answer"); };

  // The program already set it while making it (with its candidates)
  PeerConnection.prototype.setLocalDescription = function (desc) {
    var self = this;
    return this._then(function () {
      self.localDescription = { type: desc.type, sdp: desc.sdp };
      self.iceGatheringState = "complete";
      setTimeout(function () { self._fire("icegatheringstatechange"); }, 0);
    });
  };

  PeerConnection.prototype.setRemoteDescription = function (desc) {
    var self = this;
    var d = { type: desc.type, sdp: String(desc.sdp) };
    this.remoteDescription = this.currentRemoteDescription = d;
    return this._then(function () { return call("rtc_remote", { id: self._id, kind: d.type, sdp: d.sdp }); });
  };

  PeerConnection.prototype.close = function () {
    if (this._closed) return;
    this._closed = true;
    this.connectionState = "closed";
    for (var ch in this._channels) this._channels[ch].readyState = "closed";
    if (this._id !== null) call("rtc_close", { id: this._id }).catch(quiet);
  };

  window.RTCPeerConnection = PeerConnection;
})();
