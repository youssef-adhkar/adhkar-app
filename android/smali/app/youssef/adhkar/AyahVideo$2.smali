.class Lapp/youssef/adhkar/AyahVideo$2;
.super Ljava/lang/Object;
.source "AyahVideo.java"

# interfaces
.implements Ljava/lang/Runnable;


# annotations
.annotation system Ldalvik/annotation/EnclosingMethod;
    value = Lapp/youssef/adhkar/AyahVideo;->run0(Landroid/app/Activity;Ljava/lang/String;Ljava/lang/String;III)V
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x0
    name = null
.end annotation


# instance fields
.field final synthetic val$act:Landroid/app/Activity;

.field final synthetic val$fe:Ljava/lang/String;

.field final synthetic val$mp4:Ljava/io/File;


# direct methods
.method constructor <init>(Ljava/lang/String;Landroid/app/Activity;Ljava/io/File;)V
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()V"
        }
    .end annotation

    .line 202
    iput-object p1, p0, Lapp/youssef/adhkar/AyahVideo$2;->val$fe:Ljava/lang/String;

    iput-object p2, p0, Lapp/youssef/adhkar/AyahVideo$2;->val$act:Landroid/app/Activity;

    iput-object p3, p0, Lapp/youssef/adhkar/AyahVideo$2;->val$mp4:Ljava/io/File;

    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    return-void
.end method


# virtual methods
.method public run()V
    .locals 5

    const-string v0, "content://app.youssef.adhkar.img/"

    .line 204
    iget-object v1, p0, Lapp/youssef/adhkar/AyahVideo$2;->val$fe:Ljava/lang/String;

    if-eqz v1, :cond_0

    .line 205
    invoke-static {v1}, Lorg/json/JSONObject;->quote(Ljava/lang/String;)Ljava/lang/String;

    move-result-object v0

    new-instance v1, Ljava/lang/StringBuilder;

    const-string v2, "App.vsDone&&App.vsDone("

    invoke-direct {v1, v2}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    invoke-virtual {v1, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    const-string v0, ")"

    invoke-virtual {v1, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    invoke-virtual {v1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    move-result-object v1

    invoke-static {v1}, Lapp/youssef/adhkar/AyahVideo;->-$$Nest$smjs(Ljava/lang/String;)V

    .line 206
    iget-object v1, p0, Lapp/youssef/adhkar/AyahVideo$2;->val$act:Landroid/app/Activity;

    iget-object v2, p0, Lapp/youssef/adhkar/AyahVideo$2;->val$fe:Ljava/lang/String;

    new-instance v3, Ljava/lang/StringBuilder;

    const-string v4, "\u062a\u0639\u0630\u0651\u0631 \u062a\u062c\u0647\u064a\u0632 \u0627\u0644\u0641\u064a\u062f\u064a\u0648 ("

    invoke-direct {v3, v4}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    invoke-virtual {v3, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    invoke-virtual {v3, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    invoke-virtual {v3}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    move-result-object v0

    invoke-static {v1, v0}, Lapp/youssef/adhkar/AyahVideo;->-$$Nest$smtoast(Landroid/app/Activity;Ljava/lang/String;)V

    return-void

    :cond_0
    const-string v1, "App.vsDone&&App.vsDone(\'\')"

    .line 209
    invoke-static {v1}, Lapp/youssef/adhkar/AyahVideo;->-$$Nest$smjs(Ljava/lang/String;)V

    .line 211
    :try_start_0
    iget-object v1, p0, Lapp/youssef/adhkar/AyahVideo$2;->val$mp4:Ljava/io/File;

    invoke-virtual {v1}, Ljava/io/File;->getName()Ljava/lang/String;

    move-result-object v1

    new-instance v2, Ljava/lang/StringBuilder;

    invoke-direct {v2, v0}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    invoke-virtual {v2, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    invoke-virtual {v2}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    move-result-object v0

    invoke-static {v0}, Landroid/net/Uri;->parse(Ljava/lang/String;)Landroid/net/Uri;

    move-result-object v0

    .line 212
    new-instance v1, Landroid/content/Intent;

    const-string v2, "android.intent.action.SEND"

    invoke-direct {v1, v2}, Landroid/content/Intent;-><init>(Ljava/lang/String;)V

    const-string v2, "video/mp4"

    .line 213
    invoke-virtual {v1, v2}, Landroid/content/Intent;->setType(Ljava/lang/String;)Landroid/content/Intent;

    const-string v2, "android.intent.extra.STREAM"

    .line 214
    invoke-virtual {v1, v2, v0}, Landroid/content/Intent;->putExtra(Ljava/lang/String;Landroid/os/Parcelable;)Landroid/content/Intent;

    const/4 v0, 0x1

    .line 215
    invoke-virtual {v1, v0}, Landroid/content/Intent;->addFlags(I)Landroid/content/Intent;

    .line 216
    iget-object v0, p0, Lapp/youssef/adhkar/AyahVideo$2;->val$act:Landroid/app/Activity;

    const-string v2, "\u0645\u0634\u0627\u0631\u0643\u0629 \u0627\u0644\u0641\u064a\u062f\u064a\u0648"

    invoke-static {v1, v2}, Landroid/content/Intent;->createChooser(Landroid/content/Intent;Ljava/lang/CharSequence;)Landroid/content/Intent;

    move-result-object v1

    invoke-virtual {v0, v1}, Landroid/app/Activity;->startActivity(Landroid/content/Intent;)V
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    goto :goto_0

    .line 218
    :catch_0
    iget-object v0, p0, Lapp/youssef/adhkar/AyahVideo$2;->val$act:Landroid/app/Activity;

    const-string v1, "\u062a\u0639\u0630\u0651\u0631\u062a \u0627\u0644\u0645\u0634\u0627\u0631\u0643\u0629"

    invoke-static {v0, v1}, Lapp/youssef/adhkar/AyahVideo;->-$$Nest$smtoast(Landroid/app/Activity;Ljava/lang/String;)V

    :goto_0
    return-void
.end method
