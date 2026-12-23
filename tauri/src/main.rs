// The computer's program: opens the game (lib.rs; on Android the app calls run directly)
#![cfg_attr(not(debug_assertions), windows_subsystem = "windows")]

fn main() {
    pokerivals_lib::run()
}
