.class public Lapp/youssef/adhkar/AdhanActivity;
.super Landroid/app/Activity;
.source "AdhanActivity.java"


# static fields
.field static LIVE:Lapp/youssef/adhkar/AdhanActivity;


# instance fields
.field private web:Landroid/webkit/WebView;


# direct methods
.method public constructor <init>()V
    .locals 0

    .line 12
    invoke-direct {p0}, Landroid/app/Activity;-><init>()V

    return-void
.end method


# virtual methods
.method public closeAdhan()V
    .locals 0

    .line 58
    invoke-static {p0}, Lapp/youssef/adhkar/AdhanService;->stop(Landroid/content/Context;)V

    .line 59
    :try_start_0
    invoke-virtual {p0}, Lapp/youssef/adhkar/AdhanActivity;->finish()V
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    :catch_0
    return-void
.end method

.method public onBackPressed()V
    .locals 0

    .line 83
    invoke-virtual {p0}, Lapp/youssef/adhkar/AdhanActivity;->closeAdhan()V

    return-void
.end method

.method protected onCreate(Landroid/os/Bundle;)V
    .locals 8

    .line 20
    invoke-super {p0, p1}, Landroid/app/Activity;->onCreate(Landroid/os/Bundle;)V

    .line 21
    sput-object p0, Lapp/youssef/adhkar/AdhanActivity;->LIVE:Lapp/youssef/adhkar/AdhanActivity;

    .line 22
    :try_start_0
    invoke-virtual {p0}, Lapp/youssef/adhkar/AdhanActivity;->getWindow()Landroid/view/Window;

    move-result-object p1

    const v0, 0x400080

    invoke-virtual {p1, v0}, Landroid/view/Window;->addFlags(I)V
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 23
    :catch_0
    sget p1, Landroid/os/Build$VERSION;->SDK_INT:I

    const/16 v0, 0x1b

    const/4 v1, 0x1

    if-lt p1, v0, :cond_0

    .line 25
    :try_start_1
    invoke-virtual {p0, v1}, Lapp/youssef/adhkar/AdhanActivity;->setShowWhenLocked(Z)V

    .line 26
    invoke-virtual {p0, v1}, Lapp/youssef/adhkar/AdhanActivity;->setTurnScreenOn(Z)V

    goto :goto_0

    .line 29
    :cond_0
    invoke-virtual {p0}, Lapp/youssef/adhkar/AdhanActivity;->getWindow()Landroid/view/Window;

    move-result-object p1

    const/high16 v0, 0x280000

    invoke-virtual {p1, v0}, Landroid/view/Window;->addFlags(I)V
    :try_end_1
    .catch Ljava/lang/Exception; {:try_start_1 .. :try_end_1} :catch_1

    .line 32
    :catch_1
    :goto_0
    new-instance p1, Landroid/webkit/WebView;

    invoke-direct {p1, p0}, Landroid/webkit/WebView;-><init>(Landroid/content/Context;)V

    iput-object p1, p0, Lapp/youssef/adhkar/AdhanActivity;->web:Landroid/webkit/WebView;

    .line 33
    invoke-virtual {p1}, Landroid/webkit/WebView;->getSettings()Landroid/webkit/WebSettings;

    move-result-object p1

    .line 34
    invoke-virtual {p1, v1}, Landroid/webkit/WebSettings;->setJavaScriptEnabled(Z)V

    .line 35
    invoke-virtual {p1, v1}, Landroid/webkit/WebSettings;->setDomStorageEnabled(Z)V

    .line 36
    invoke-virtual {p1, v1}, Landroid/webkit/WebSettings;->setAllowFileAccess(Z)V

    const/4 v0, 0x0

    .line 37
    invoke-virtual {p1, v0}, Landroid/webkit/WebSettings;->setMediaPlaybackRequiresUserGesture(Z)V

    const-string v0, "UTF-8"

    .line 38
    invoke-virtual {p1, v0}, Landroid/webkit/WebSettings;->setDefaultTextEncodingName(Ljava/lang/String;)V

    .line 39
    iget-object p1, p0, Lapp/youssef/adhkar/AdhanActivity;->web:Landroid/webkit/WebView;

    const v1, -0xf4efe0

    invoke-virtual {p1, v1}, Landroid/webkit/WebView;->setBackgroundColor(I)V

    .line 40
    iget-object p1, p0, Lapp/youssef/adhkar/AdhanActivity;->web:Landroid/webkit/WebView;

    new-instance v1, Landroid/webkit/WebViewClient;

    invoke-direct {v1}, Landroid/webkit/WebViewClient;-><init>()V

    invoke-virtual {p1, v1}, Landroid/webkit/WebView;->setWebViewClient(Landroid/webkit/WebViewClient;)V

    .line 41
    iget-object p1, p0, Lapp/youssef/adhkar/AdhanActivity;->web:Landroid/webkit/WebView;

    new-instance v1, Lapp/youssef/adhkar/Bridge;

    invoke-direct {v1, p0}, Lapp/youssef/adhkar/Bridge;-><init>(Landroid/app/Activity;)V

    const-string v2, "Android"

    invoke-virtual {p1, v1, v2}, Landroid/webkit/WebView;->addJavascriptInterface(Ljava/lang/Object;Ljava/lang/String;)V

    .line 42
    iget-object p1, p0, Lapp/youssef/adhkar/AdhanActivity;->web:Landroid/webkit/WebView;

    invoke-virtual {p0, p1}, Lapp/youssef/adhkar/AdhanActivity;->setContentView(Landroid/view/View;)V

    .line 44
    invoke-virtual {p0}, Lapp/youssef/adhkar/AdhanActivity;->getIntent()Landroid/content/Intent;

    move-result-object p1

    const/4 v1, 0x2

    if-eqz p1, :cond_1

    invoke-virtual {p0}, Lapp/youssef/adhkar/AdhanActivity;->getIntent()Landroid/content/Intent;

    move-result-object p1

    const-string v2, "pi"

    invoke-virtual {p1, v2, v1}, Landroid/content/Intent;->getIntExtra(Ljava/lang/String;I)I

    move-result v1

    .line 45
    :cond_1
    invoke-virtual {p0}, Lapp/youssef/adhkar/AdhanActivity;->getIntent()Landroid/content/Intent;

    move-result-object p1

    if-eqz p1, :cond_2

    invoke-virtual {p0}, Lapp/youssef/adhkar/AdhanActivity;->getIntent()Landroid/content/Intent;

    move-result-object p1

    const-string v2, "pn"

    invoke-virtual {p1, v2}, Landroid/content/Intent;->getStringExtra(Ljava/lang/String;)Ljava/lang/String;

    move-result-object p1

    goto :goto_1

    :cond_2
    const/4 p1, 0x0

    .line 46
    :goto_1
    invoke-virtual {p0}, Lapp/youssef/adhkar/AdhanActivity;->getIntent()Landroid/content/Intent;

    move-result-object v2

    const-wide/16 v3, 0x0

    if-eqz v2, :cond_3

    invoke-virtual {p0}, Lapp/youssef/adhkar/AdhanActivity;->getIntent()Landroid/content/Intent;

    move-result-object v2

    const-string v5, "ts"

    invoke-virtual {v2, v5, v3, v4}, Landroid/content/Intent;->getLongExtra(Ljava/lang/String;J)J

    move-result-wide v5

    goto :goto_2

    :cond_3
    move-wide v5, v3

    .line 47
    :goto_2
    new-instance v2, Ljava/lang/StringBuilder;

    const-string v7, "file:///android_asset/index.html?adhan=1&pi="

    invoke-direct {v2, v7}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    invoke-virtual {v2, v1}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    invoke-virtual {v2}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    move-result-object v1

    if-eqz p1, :cond_4

    .line 49
    :try_start_2
    invoke-virtual {p1}, Ljava/lang/String;->length()I

    move-result v2

    if-lez v2, :cond_4

    invoke-static {p1, v0}, Ljava/net/URLEncoder;->encode(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    move-result-object p1

    new-instance v0, Ljava/lang/StringBuilder;

    invoke-direct {v0}, Ljava/lang/StringBuilder;-><init>()V

    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    const-string v2, "&pn="

    invoke-virtual {v0, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    invoke-virtual {v0, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    move-result-object p1
    :try_end_2
    .catch Ljava/lang/Exception; {:try_start_2 .. :try_end_2} :catch_2

    move-object v1, p1

    :catch_2
    :cond_4
    cmp-long p1, v5, v3

    if-lez p1, :cond_5

    .line 51
    new-instance p1, Ljava/lang/StringBuilder;

    invoke-direct {p1}, Ljava/lang/StringBuilder;-><init>()V

    invoke-virtual {p1, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    const-string v0, "&ts="

    invoke-virtual {p1, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    invoke-virtual {p1, v5, v6}, Ljava/lang/StringBuilder;->append(J)Ljava/lang/StringBuilder;

    invoke-virtual {p1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    move-result-object v1

    .line 52
    :cond_5
    new-instance p1, Ljava/lang/StringBuilder;

    invoke-direct {p1}, Ljava/lang/StringBuilder;-><init>()V

    invoke-virtual {p1, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    const-string v0, "&nosplash=1&norev=1"

    invoke-virtual {p1, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    invoke-virtual {p1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    move-result-object p1

    .line 53
    iget-object v0, p0, Lapp/youssef/adhkar/AdhanActivity;->web:Landroid/webkit/WebView;

    invoke-virtual {v0, p1}, Landroid/webkit/WebView;->loadUrl(Ljava/lang/String;)V

    return-void
.end method

.method protected onDestroy()V
    .locals 1

    .line 76
    sget-object v0, Lapp/youssef/adhkar/AdhanActivity;->LIVE:Lapp/youssef/adhkar/AdhanActivity;

    if-ne v0, p0, :cond_0

    const/4 v0, 0x0

    sput-object v0, Lapp/youssef/adhkar/AdhanActivity;->LIVE:Lapp/youssef/adhkar/AdhanActivity;

    .line 77
    :cond_0
    :try_start_0
    iget-object v0, p0, Lapp/youssef/adhkar/AdhanActivity;->web:Landroid/webkit/WebView;

    if-eqz v0, :cond_1

    invoke-virtual {v0}, Landroid/webkit/WebView;->destroy()V
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 78
    :catch_0
    :cond_1
    invoke-super {p0}, Landroid/app/Activity;->onDestroy()V

    return-void
.end method

.method public openPostPrayer(I)V
    .locals 2

    .line 64
    invoke-static {p0}, Lapp/youssef/adhkar/AdhanService;->stop(Landroid/content/Context;)V

    .line 66
    :try_start_0
    new-instance v0, Landroid/content/Intent;

    const-class v1, Lapp/youssef/adhkar/MainActivity;

    invoke-direct {v0, p0, v1}, Landroid/content/Intent;-><init>(Landroid/content/Context;Ljava/lang/Class;)V

    const/high16 v1, 0x14000000

    .line 67
    invoke-virtual {v0, v1}, Landroid/content/Intent;->setFlags(I)Landroid/content/Intent;

    const-string v1, "post"

    .line 68
    invoke-virtual {v0, v1, p1}, Landroid/content/Intent;->putExtra(Ljava/lang/String;I)Landroid/content/Intent;

    .line 69
    invoke-virtual {p0, v0}, Lapp/youssef/adhkar/AdhanActivity;->startActivity(Landroid/content/Intent;)V
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 71
    :catch_0
    :try_start_1
    invoke-virtual {p0}, Lapp/youssef/adhkar/AdhanActivity;->finish()V
    :try_end_1
    .catch Ljava/lang/Exception; {:try_start_1 .. :try_end_1} :catch_1

    :catch_1
    return-void
.end method
