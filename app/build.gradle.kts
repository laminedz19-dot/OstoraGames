plugins {
    id("com.android.application")
    id("org.jetbrains.kotlin.android")
}

val webAssets = layout.buildDirectory.dir("generated/webAssets")

tasks.register<Sync>("syncWebAssets") {
    into(webAssets)
    from(rootProject.projectDir.resolve("index.html"))
    from(rootProject.projectDir.resolve("assets")) { into("assets") }
    from(rootProject.projectDir.resolve("games")) { into("games") }
    from(rootProject.projectDir.resolve("templates")) { into("templates") }
}

android {
    namespace = "dz.ostoragames.app"
    compileSdk = 35

    defaultConfig {
        applicationId = "dz.ostoragames.app"
        minSdk = 23
        targetSdk = 35
        versionCode = 1
        versionName = "1.0.0"
    }

    sourceSets.getByName("main").assets.srcDir(webAssets)
    compileOptions {
        sourceCompatibility = JavaVersion.VERSION_17
        targetCompatibility = JavaVersion.VERSION_17
    }
    kotlinOptions {
        jvmTarget = "17"
    }
}

tasks.named("preBuild").configure {
    dependsOn("syncWebAssets")
}
