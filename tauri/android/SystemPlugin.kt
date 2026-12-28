package xyz.pokerivals.local

import android.app.Activity
import android.content.Intent
import android.net.Uri
import android.provider.DocumentsContract
import android.view.WindowManager
import android.webkit.WebView
import androidx.activity.OnBackPressedCallback
import androidx.activity.result.ActivityResult
import androidx.appcompat.app.AppCompatActivity
import androidx.core.view.WindowCompat
import androidx.core.view.WindowInsetsCompat
import androidx.core.view.WindowInsetsControllerCompat
import app.tauri.annotation.ActivityCallback
import app.tauri.annotation.Command
import app.tauri.annotation.InvokeArg
import app.tauri.annotation.TauriPlugin
import app.tauri.plugin.Invoke
import app.tauri.plugin.JSObject
import app.tauri.plugin.Plugin

@InvokeArg
class FileArgs {
  lateinit var uri: String
}

@InvokeArg
class AwakeArgs {
  var on: Boolean = false
}

// Android's own buttons, as in other games: the system bars stay hidden (a swipe from the edge shows them for a
// moment) and Back is the game's Escape (in a battle it opens the pause; in the menus it goes back), never leaving
// the screen through the page's history. The screen stays on while the game asks for it. Also the game's data chosen by
// hand: picked with ACTION_OPEN_DOCUMENT (it lets the app delete the file once copied, so it does not take up its space
// twice) and deleted afterwards.
@TauriPlugin
class SystemPlugin(private val activity: Activity) : Plugin(activity) {
  private var webView: WebView? = null

  private val back = object : OnBackPressedCallback(true) {
    override fun handleOnBackPressed() {
      webView?.evaluateJavascript(ESCAPE, null)
    }
  }

  init {
    (activity as AppCompatActivity).onBackPressedDispatcher.addCallback(activity, back)
  }

  override fun load(webView: WebView) {
    this.webView = webView
    hideBars()
  }

  // Coming back to the game (from another app or from Android's file picker) hides them again
  override fun onResume() {
    hideBars()
  }

  @Command
  fun pickFile(invoke: Invoke) {
    val intent = Intent(Intent.ACTION_OPEN_DOCUMENT)
    intent.addCategory(Intent.CATEGORY_OPENABLE)
    intent.type = "*/*"
    startActivityForResult(invoke, intent, "filePicked")
  }

  // Cancelled: an empty address
  @ActivityCallback
  fun filePicked(invoke: Invoke, result: ActivityResult) {
    val uri = if (result.resultCode == Activity.RESULT_OK) result.data?.data else null
    val out = JSObject()
    out.put("uri", uri?.toString() ?: "")
    invoke.resolve(out)
  }

  @Command
  fun deleteFile(invoke: Invoke) {
    val args = invoke.parseArgs(FileArgs::class.java)
    val deleted = try {
      DocumentsContract.deleteDocument(activity.contentResolver, Uri.parse(args.uri))
    } catch (e: Exception) {
      false
    }
    val out = JSObject()
    out.put("deleted", deleted)
    invoke.resolve(out)
  }

  @Command
  fun keepAwake(invoke: Invoke) {
    val on = invoke.parseArgs(AwakeArgs::class.java).on
    activity.runOnUiThread {
      val flag = WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON
      if (on) activity.window.addFlags(flag) else activity.window.clearFlags(flag)
    }
    invoke.resolve()
  }

  private fun hideBars() {
    activity.runOnUiThread {
      val bars = WindowCompat.getInsetsController(activity.window, activity.window.decorView)
      bars.systemBarsBehavior = WindowInsetsControllerCompat.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE
      bars.hide(WindowInsetsCompat.Type.systemBars())
    }
  }

  private companion object {
    // The Escape key pressed and released on whatever has the focus (it reaches the game's key handlers)
    const val ESCAPE = "(function () { var o = { key: 'Escape', code: 'Escape', keyCode: 27, which: 27, bubbles: true, cancelable: true }; var t = document.activeElement || document.body; t.dispatchEvent(new KeyboardEvent('keydown', o)); setTimeout(function () { t.dispatchEvent(new KeyboardEvent('keyup', o)); }, 80); })()"
  }
}
