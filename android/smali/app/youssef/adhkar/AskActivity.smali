.class public Lapp/youssef/adhkar/AskActivity;
.super Landroid/app/Activity;
.source "AskActivity.java"


# instance fields
.field private idx:I

.field private name:Ljava/lang/String;

.field private web:Landroid/webkit/WebView;


# direct methods
.method public constructor <init>()V
    .locals 1

    .line 15
    invoke-direct {p0}, Landroid/app/Activity;-><init>()V

    const/4 v0, 0x2

    .line 17
    iput v0, p0, Lapp/youssef/adhkar/AskActivity;->idx:I

    const-string v0, ""

    .line 18
    iput-object v0, p0, Lapp/youssef/adhkar/AskActivity;->name:Ljava/lang/String;

    return-void
.end method

.method private cancelNote()V
    .locals 2

    :try_start_0
    const-string v0, "notification"

    .line 61
    invoke-virtual {p0, v0}, Lapp/youssef/adhkar/AskActivity;->getSystemService(Ljava/lang/String;)Ljava/lang/Object;

    move-result-object v0

    check-cast v0, Landroid/app/NotificationManager;

    if-eqz v0, :cond_0

    const/16 v1, 0x30c

    .line 62
    invoke-virtual {v0, v1}, Landroid/app/NotificationManager;->cancel(I)V
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    :catch_0
    :cond_0
    return-void
.end method

.method private load(Landroid/content/Intent;)V
    .locals 3

    const/4 v0, 0x2

    if-eqz p1, :cond_0

    const-string v1, "pi"

    .line 43
    invoke-virtual {p1, v1, v0}, Landroid/content/Intent;->getIntExtra(Ljava/lang/String;I)I

    move-result v0

    :cond_0
    iput v0, p0, Lapp/youssef/adhkar/AskActivity;->idx:I

    if-eqz p1, :cond_1

    const-string v0, "pn"

    .line 44
    invoke-virtual {p1, v0}, Landroid/content/Intent;->getStringExtra(Ljava/lang/String;)Ljava/lang/String;

    move-result-object p1

    goto :goto_0

    :cond_1
    const/4 p1, 0x0

    :goto_0
    if-nez p1, :cond_2

    const-string p1, ""

    .line 45
    :cond_2
    iput-object p1, p0, Lapp/youssef/adhkar/AskActivity;->name:Ljava/lang/String;

    .line 46
    iget p1, p0, Lapp/youssef/adhkar/AskActivity;->idx:I

    new-instance v0, Ljava/lang/StringBuilder;

    const-string v1, "file:///android_asset/index.html?ask=1&pi="

    invoke-direct {v0, v1}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    invoke-virtual {v0, p1}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    move-result-object p1

    .line 47
    :try_start_0
    iget-object v0, p0, Lapp/youssef/adhkar/AskActivity;->name:Ljava/lang/String;

    invoke-virtual {v0}, Ljava/lang/String;->length()I

    move-result v0

    if-lez v0, :cond_3

    iget-object v0, p0, Lapp/youssef/adhkar/AskActivity;->name:Ljava/lang/String;

    const-string v1, "UTF-8"

    invoke-static {v0, v1}, Ljava/net/URLEncoder;->encode(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    move-result-object v0

    new-instance v1, Ljava/lang/StringBuilder;

    invoke-direct {v1}, Ljava/lang/StringBuilder;-><init>()V

    invoke-virtual {v1, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    const-string v2, "&pn="

    invoke-virtual {v1, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    invoke-virtual {v1, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    invoke-virtual {v1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    move-result-object p1
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 48
    :catch_0
    :cond_3
    new-instance v0, Ljava/lang/StringBuilder;

    invoke-direct {v0}, Ljava/lang/StringBuilder;-><init>()V

    invoke-virtual {v0, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    const-string p1, "&nosplash=1&norev=1"

    invoke-virtual {v0, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    move-result-object p1

    .line 49
    iget-object v0, p0, Lapp/youssef/adhkar/AskActivity;->web:Landroid/webkit/WebView;

    invoke-virtual {v0, p1}, Landroid/webkit/WebView;->loadUrl(Ljava/lang/String;)V

    return-void
.end method


# virtual methods
.method public close()V
    .locals 0

    .line 85
    invoke-direct {p0}, Lapp/youssef/adhkar/AskActivity;->cancelNote()V

    :try_start_0
    invoke-static {p0}, Lapp/youssef/adhkar/Scheduler;->scheduleAsk(Landroid/content/Context;)V
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    :catch_0
    invoke-virtual {p0}, Lapp/youssef/adhkar/AskActivity;->finish()V

    return-void
.end method

.method public later()V
    .locals 2

    .line 80
    invoke-direct {p0}, Lapp/youssef/adhkar/AskActivity;->cancelNote()V

    .line 81
    :try_start_0
    iget v0, p0, Lapp/youssef/adhkar/AskActivity;->idx:I

    iget-object v1, p0, Lapp/youssef/adhkar/AskActivity;->name:Ljava/lang/String;

    invoke-static {p0, v0, v1}, Lapp/youssef/adhkar/Scheduler;->scheduleAskRetry(Landroid/content/Context;ILjava/lang/String;)V
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 82
    :catch_0
    invoke-virtual {p0}, Lapp/youssef/adhkar/AskActivity;->finish()V

    return-void
.end method

.method public onBackPressed()V
    .locals 0

    .line 94
    invoke-virtual {p0}, Lapp/youssef/adhkar/AskActivity;->close()V

    return-void
.end method

.method protected onCreate(Landroid/os/Bundle;)V
    .locals 2

    .line 22
    invoke-super {p0, p1}, Landroid/app/Activity;->onCreate(Landroid/os/Bundle;)V

    .line 23
    :try_start_0
    invoke-virtual {p0}, Lapp/youssef/adhkar/AskActivity;->getWindow()Landroid/view/Window;

    move-result-object p1

    const v0, 0x400080

    invoke-virtual {p1, v0}, Landroid/view/Window;->addFlags(I)V
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 24
    :catch_0
    sget p1, Landroid/os/Build$VERSION;->SDK_INT:I

    const/16 v0, 0x1b

    const/4 v1, 0x1

    if-lt p1, v0, :cond_0

    .line 25
    :try_start_1
    invoke-virtual {p0, v1}, Lapp/youssef/adhkar/AskActivity;->setShowWhenLocked(Z)V

    invoke-virtual {p0, v1}, Lapp/youssef/adhkar/AskActivity;->setTurnScreenOn(Z)V

    goto :goto_0

    .line 27
    :cond_0
    invoke-virtual {p0}, Lapp/youssef/adhkar/AskActivity;->getWindow()Landroid/view/Window;

    move-result-object p1

    const/high16 v0, 0x280000

    invoke-virtual {p1, v0}, Landroid/view/Window;->addFlags(I)V
    :try_end_1
    .catch Ljava/lang/Exception; {:try_start_1 .. :try_end_1} :catch_1

    .line 29
    :catch_1
    :goto_0
    new-instance p1, Landroid/webkit/WebView;

    invoke-direct {p1, p0}, Landroid/webkit/WebView;-><init>(Landroid/content/Context;)V

    iput-object p1, p0, Lapp/youssef/adhkar/AskActivity;->web:Landroid/webkit/WebView;

    .line 30
    invoke-virtual {p1}, Landroid/webkit/WebView;->getSettings()Landroid/webkit/WebSettings;

    move-result-object p1

    .line 31
    invoke-virtual {p1, v1}, Landroid/webkit/WebSettings;->setJavaScriptEnabled(Z)V

    .line 32
    invoke-virtual {p1, v1}, Landroid/webkit/WebSettings;->setDomStorageEnabled(Z)V

    .line 33
    invoke-virtual {p1, v1}, Landroid/webkit/WebSettings;->setAllowFileAccess(Z)V

    const-string v0, "UTF-8"

    .line 34
    invoke-virtual {p1, v0}, Landroid/webkit/WebSettings;->setDefaultTextEncodingName(Ljava/lang/String;)V

    .line 35
    iget-object p1, p0, Lapp/youssef/adhkar/AskActivity;->web:Landroid/webkit/WebView;

    const v0, -0xf4efe0

    invoke-virtual {p1, v0}, Landroid/webkit/WebView;->setBackgroundColor(I)V

    .line 36
    iget-object p1, p0, Lapp/youssef/adhkar/AskActivity;->web:Landroid/webkit/WebView;

    new-instance v0, Landroid/webkit/WebViewClient;

    invoke-direct {v0}, Landroid/webkit/WebViewClient;-><init>()V

    invoke-virtual {p1, v0}, Landroid/webkit/WebView;->setWebViewClient(Landroid/webkit/WebViewClient;)V

    .line 37
    iget-object p1, p0, Lapp/youssef/adhkar/AskActivity;->web:Landroid/webkit/WebView;

    new-instance v0, Lapp/youssef/adhkar/Bridge;

    invoke-direct {v0, p0}, Lapp/youssef/adhkar/Bridge;-><init>(Landroid/app/Activity;)V

    const-string v1, "Android"

    invoke-virtual {p1, v0, v1}, Landroid/webkit/WebView;->addJavascriptInterface(Ljava/lang/Object;Ljava/lang/String;)V

    .line 38
    iget-object p1, p0, Lapp/youssef/adhkar/AskActivity;->web:Landroid/webkit/WebView;

    invoke-virtual {p0, p1}, Lapp/youssef/adhkar/AskActivity;->setContentView(Landroid/view/View;)V

    .line 39
    invoke-virtual {p0}, Lapp/youssef/adhkar/AskActivity;->getIntent()Landroid/content/Intent;

    move-result-object p1

    invoke-direct {p0, p1}, Lapp/youssef/adhkar/AskActivity;->load(Landroid/content/Intent;)V

    return-void
.end method

.method protected onDestroy()V
    .locals 1

    .line 89
    :try_start_0
    iget-object v0, p0, Lapp/youssef/adhkar/AskActivity;->web:Landroid/webkit/WebView;

    if-eqz v0, :cond_0

    invoke-virtual {v0}, Landroid/webkit/WebView;->destroy()V
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 90
    :catch_0
    :cond_0
    invoke-super {p0}, Landroid/app/Activity;->onDestroy()V

    return-void
.end method

.method protected onNewIntent(Landroid/content/Intent;)V
    .locals 0

    .line 54
    invoke-super {p0, p1}, Landroid/app/Activity;->onNewIntent(Landroid/content/Intent;)V

    .line 55
    invoke-virtual {p0, p1}, Lapp/youssef/adhkar/AskActivity;->setIntent(Landroid/content/Intent;)V

    .line 56
    invoke-direct {p0, p1}, Lapp/youssef/adhkar/AskActivity;->load(Landroid/content/Intent;)V

    return-void
.end method

.method public yes()V
    .locals 3

    .line 67
    invoke-direct {p0}, Lapp/youssef/adhkar/AskActivity;->cancelNote()V

    .line 69
    :try_start_0
    new-instance v0, Landroid/content/Intent;

    const-class v1, Lapp/youssef/adhkar/MainActivity;

    invoke-direct {v0, p0, v1}, Landroid/content/Intent;-><init>(Landroid/content/Context;Ljava/lang/Class;)V

    const/high16 v1, 0x14000000

    .line 70
    invoke-virtual {v0, v1}, Landroid/content/Intent;->setFlags(I)Landroid/content/Intent;

    const-string v1, "pp"

    .line 71
    iget v2, p0, Lapp/youssef/adhkar/AskActivity;->idx:I

    invoke-virtual {v0, v1, v2}, Landroid/content/Intent;->putExtra(Ljava/lang/String;I)Landroid/content/Intent;

    const-string v1, "pn"

    .line 72
    iget-object v2, p0, Lapp/youssef/adhkar/AskActivity;->name:Ljava/lang/String;

    invoke-virtual {v0, v1, v2}, Landroid/content/Intent;->putExtra(Ljava/lang/String;Ljava/lang/String;)Landroid/content/Intent;

    .line 73
    invoke-virtual {p0, v0}, Lapp/youssef/adhkar/AskActivity;->startActivity(Landroid/content/Intent;)V
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 75
    :catch_0
    :try_start_1
    invoke-static {p0}, Lapp/youssef/adhkar/Scheduler;->scheduleAsk(Landroid/content/Context;)V
    :try_end_1
    .catch Ljava/lang/Exception; {:try_start_1 .. :try_end_1} :catch_1

    .line 76
    :catch_1
    invoke-virtual {p0}, Lapp/youssef/adhkar/AskActivity;->finish()V

    return-void
.end method
