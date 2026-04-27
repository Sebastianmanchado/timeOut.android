package com.timeout.cardwriter

import kotlin.system.exitProcess

fun main(args: Array<String>) {
    System.err.println("cardwriter-cli — implemented in F1.")
    System.err.println("Will accept: --uuid <uuid> --secret-key <base64> [--out hex|ndef]")
    exitProcess(0)
}
