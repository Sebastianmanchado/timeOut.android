plugins {
    alias(libs.plugins.kotlin.jvm)
    application
}

kotlin {
    jvmToolchain(17)
}

application {
    mainClass.set("com.timeout.cardwriter.MainKt")
    applicationName = "cardwriter"
}

dependencies {
    testImplementation(libs.junit)
}
