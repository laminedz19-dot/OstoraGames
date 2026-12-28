package dz.ostoragames.app

import android.app.Activity
import android.content.res.ColorStateList
import android.content.Intent
import android.os.Bundle
import android.print.PrintAttributes
import android.print.PrintManager
import android.view.Gravity
import android.view.View
import android.view.ViewGroup
import android.webkit.WebChromeClient
import android.webkit.WebResourceRequest
import android.webkit.WebSettings
import android.webkit.WebView
import android.webkit.WebViewClient
import android.widget.Button
import android.widget.LinearLayout
import android.widget.ProgressBar
import android.widget.TextView
import android.widget.Toast

class MainActivity : Activity() {
    private lateinit var webView: WebView
    private lateinit var pageProgress: ProgressBar
    private lateinit var printButton: Button
    private lateinit var backButton: Button

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)

        val root = LinearLayout(this).apply {
            orientation = LinearLayout.VERTICAL
            setBackgroundColor(0xFF17152B.toInt())
        }

        val toolbar = LinearLayout(this).apply {
            orientation = LinearLayout.HORIZONTAL
            gravity = Gravity.CENTER_VERTICAL
            setPadding(16, 10, 16, 10)
            setBackgroundColor(0xFF24213D.toInt())
        }

        val title = TextView(this).apply {
            text = "OstoraGames"
            textSize = 19f
            setTextColor(0xFFFFFFFF.toInt())
            gravity = Gravity.CENTER_VERTICAL
        }
        toolbar.addView(
            title,
            LinearLayout.LayoutParams(0, ViewGroup.LayoutParams.WRAP_CONTENT, 1f)
        )

        backButton = Button(this).apply {
            text = getString(R.string.back)
            isAllCaps = false
            isEnabled = false
            contentDescription = getString(R.string.back)
            setOnClickListener {
                if (::webView.isInitialized && webView.canGoBack()) webView.goBack()
            }
        }
        toolbar.addView(backButton)

        val reloadButton = Button(this).apply {
            text = getString(R.string.reload)
            isAllCaps = false
            contentDescription = getString(R.string.reload)
            setOnClickListener {
                if (::webView.isInitialized) webView.reload()
            }
        }
        toolbar.addView(reloadButton)

        printButton = Button(this).apply {
            text = getString(R.string.print)
            isAllCaps = false
            isEnabled = false
            setOnClickListener { printCurrentPage() }
        }
        toolbar.addView(printButton)

        pageProgress = ProgressBar(this, null, android.R.attr.progressBarStyleHorizontal).apply {
            max = 100
            progress = 0
            progressTintList = ColorStateList.valueOf(0xFF9B7BFF.toInt())
            progressBackgroundTintList = ColorStateList.valueOf(0xFF393451.toInt())
            visibility = View.GONE
            contentDescription = getString(R.string.page_loading_description)
        }

        webView = WebView(this).apply {
            setBackgroundColor(0xFF17152B.toInt())
            settings.javaScriptEnabled = true
            settings.domStorageEnabled = true
            settings.databaseEnabled = false
            settings.allowFileAccess = true
            settings.allowContentAccess = false
            settings.allowFileAccessFromFileURLs = false
            settings.allowUniversalAccessFromFileURLs = false
            settings.mixedContentMode = WebSettings.MIXED_CONTENT_NEVER_ALLOW
            settings.javaScriptCanOpenWindowsAutomatically = false
            webChromeClient = object : WebChromeClient() {
                override fun onProgressChanged(view: WebView?, newProgress: Int) {
                    pageProgress.progress = newProgress
                    pageProgress.visibility = if (newProgress in 1..99) View.VISIBLE else View.GONE
                    printButton.isEnabled = newProgress >= 100
                }
            }
            webViewClient = object : WebViewClient() {
                override fun onPageFinished(view: WebView?, url: String?) {
                    backButton.isEnabled = this@MainActivity.webView.canGoBack()
                }

                override fun shouldOverrideUrlLoading(
                    view: WebView,
                    request: WebResourceRequest
                ): Boolean {
                    val url = request.url.toString()
                    if (url.startsWith("file:///android_asset/") || url == "about:blank") {
                        return false
                    }
                    if (url.startsWith("https://") || url.startsWith("http://")) {
                        runCatching {
                            startActivity(Intent(Intent.ACTION_VIEW, request.url))
                        }
                        return true
                    }
                    return true
                }
            }
        }

        root.addView(toolbar)
        root.addView(pageProgress, LinearLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, 4))
        root.addView(
            webView,
            LinearLayout.LayoutParams(
                ViewGroup.LayoutParams.MATCH_PARENT,
                0,
                1f
            )
        )
        setContentView(root)
        val restored = savedInstanceState?.let { webView.restoreState(it) }
        if (restored == null) {
            webView.loadUrl("file:///android_asset/index.html")
        }
    }

    override fun onSaveInstanceState(outState: Bundle) {
        webView.saveState(outState)
        super.onSaveInstanceState(outState)
    }

    private fun printCurrentPage() {
        val printManager = getSystemService(PRINT_SERVICE) as? PrintManager
        if (printManager == null) {
            Toast.makeText(this, getString(R.string.print_unavailable), Toast.LENGTH_SHORT).show()
            return
        }
        val documentTitle = webView.title?.takeIf { it.isNotBlank() } ?: "OstoraGames"
        val adapter = webView.createPrintDocumentAdapter(documentTitle)
        printManager.print(
            documentTitle,
            adapter,
            PrintAttributes.Builder().build()
        )
    }

    @Deprecated("Deprecated in Android API; retained for compatibility with older devices")
    override fun onBackPressed() {
        if (::webView.isInitialized && webView.canGoBack()) {
            webView.goBack()
        } else {
            super.onBackPressed()
        }
    }

    override fun onDestroy() {
        if (::webView.isInitialized) {
            webView.apply {
                stopLoading()
                loadUrl("about:blank")
                clearHistory()
                removeAllViews()
                destroy()
            }
        }
        super.onDestroy()
    }
}
