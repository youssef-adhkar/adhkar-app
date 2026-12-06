.class Lapp/youssef/adhkar/MainActivity$3;
.super Ljava/lang/Object;
.source "MainActivity.java"

# interfaces
.implements Ljava/lang/Runnable;


# annotations
.annotation system Ldalvik/annotation/EnclosingMethod;
    value = Lapp/youssef/adhkar/MainActivity;->onRequestPermissionsResult(I[Ljava/lang/String;[I)V
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x0
    name = null
.end annotation


# instance fields
.field final synthetic this$0:Lapp/youssef/adhkar/MainActivity;


# direct methods
.method constructor <init>(Lapp/youssef/adhkar/MainActivity;)V
    .locals 0

    .line 202
    iput-object p1, p0, Lapp/youssef/adhkar/MainActivity$3;->this$0:Lapp/youssef/adhkar/MainActivity;

    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    return-void
.end method


# virtual methods
.method public run()V
    .locals 3

    .line 202
    :try_start_0
    iget-object v0, p0, Lapp/youssef/adhkar/MainActivity$3;->this$0:Lapp/youssef/adhkar/MainActivity;

    invoke-static {v0}, Lapp/youssef/adhkar/MainActivity;->-$$Nest$fgetweb(Lapp/youssef/adhkar/MainActivity;)Landroid/webkit/WebView;

    move-result-object v0

    const-string v1, "window.App&&App.permResume&&App.permResume()"

    const/4 v2, 0x0

    invoke-virtual {v0, v1, v2}, Landroid/webkit/WebView;->evaluateJavascript(Ljava/lang/String;Landroid/webkit/ValueCallback;)V
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    :catch_0
    return-void
.end method
