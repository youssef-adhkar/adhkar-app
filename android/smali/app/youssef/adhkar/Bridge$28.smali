.class Lapp/youssef/adhkar/Bridge$28;
.super Ljava/lang/Object;
.source "Bridge.java"

# interfaces
.implements Ljava/lang/Runnable;


# annotations
.annotation system Ldalvik/annotation/EnclosingMethod;
    value = Lapp/youssef/adhkar/Bridge;->shareFileBase64(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)V
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x0
    name = null
.end annotation


# instance fields
.field final synthetic this$0:Lapp/youssef/adhkar/Bridge;

.field final synthetic val$type:Ljava/lang/String;

.field final synthetic val$u:Landroid/net/Uri;


# direct methods
.method constructor <init>(Lapp/youssef/adhkar/Bridge;Ljava/lang/String;Landroid/net/Uri;)V
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()V"
        }
    .end annotation

    .line 1662
    iput-object p1, p0, Lapp/youssef/adhkar/Bridge$28;->this$0:Lapp/youssef/adhkar/Bridge;

    iput-object p2, p0, Lapp/youssef/adhkar/Bridge$28;->val$type:Ljava/lang/String;

    iput-object p3, p0, Lapp/youssef/adhkar/Bridge$28;->val$u:Landroid/net/Uri;

    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    return-void
.end method


# virtual methods
.method public run()V
    .locals 3

    .line 1665
    :try_start_0
    new-instance v0, Landroid/content/Intent;

    const-string v1, "android.intent.action.SEND"

    invoke-direct {v0, v1}, Landroid/content/Intent;-><init>(Ljava/lang/String;)V

    .line 1666
    iget-object v1, p0, Lapp/youssef/adhkar/Bridge$28;->val$type:Ljava/lang/String;

    invoke-virtual {v0, v1}, Landroid/content/Intent;->setType(Ljava/lang/String;)Landroid/content/Intent;

    const-string v1, "android.intent.extra.STREAM"

    .line 1667
    iget-object v2, p0, Lapp/youssef/adhkar/Bridge$28;->val$u:Landroid/net/Uri;

    invoke-virtual {v0, v1, v2}, Landroid/content/Intent;->putExtra(Ljava/lang/String;Landroid/os/Parcelable;)Landroid/content/Intent;

    const/4 v1, 0x1

    .line 1668
    invoke-virtual {v0, v1}, Landroid/content/Intent;->addFlags(I)Landroid/content/Intent;

    .line 1669
    iget-object v1, p0, Lapp/youssef/adhkar/Bridge$28;->this$0:Lapp/youssef/adhkar/Bridge;

    invoke-static {v1}, Lapp/youssef/adhkar/Bridge;->-$$Nest$fgetact(Lapp/youssef/adhkar/Bridge;)Landroid/app/Activity;

    move-result-object v1

    const-string v2, "\u0645\u0634\u0627\u0631\u0643\u0629 \u0627\u0644\u0645\u0642\u0637\u0639"

    invoke-static {v0, v2}, Landroid/content/Intent;->createChooser(Landroid/content/Intent;Ljava/lang/CharSequence;)Landroid/content/Intent;

    move-result-object v0

    invoke-virtual {v1, v0}, Landroid/app/Activity;->startActivity(Landroid/content/Intent;)V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    :catchall_0
    return-void
.end method
