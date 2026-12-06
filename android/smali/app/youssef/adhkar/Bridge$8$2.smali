.class Lapp/youssef/adhkar/Bridge$8$2;
.super Ljava/lang/Object;
.source "Bridge.java"

# interfaces
.implements Ljava/lang/Runnable;


# annotations
.annotation system Ldalvik/annotation/EnclosingMethod;
    value = Lapp/youssef/adhkar/Bridge$8;->run()V
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x0
    name = null
.end annotation


# instance fields
.field final synthetic this$1:Lapp/youssef/adhkar/Bridge$8;


# direct methods
.method constructor <init>(Lapp/youssef/adhkar/Bridge$8;)V
    .locals 0

    .line 271
    iput-object p1, p0, Lapp/youssef/adhkar/Bridge$8$2;->this$1:Lapp/youssef/adhkar/Bridge$8;

    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    return-void
.end method


# virtual methods
.method public run()V
    .locals 3

    .line 271
    :try_start_0
    iget-object v0, p0, Lapp/youssef/adhkar/Bridge$8$2;->this$1:Lapp/youssef/adhkar/Bridge$8;

    iget-object v0, v0, Lapp/youssef/adhkar/Bridge$8;->this$0:Lapp/youssef/adhkar/Bridge;

    invoke-static {v0}, Lapp/youssef/adhkar/Bridge;->-$$Nest$fgetact(Lapp/youssef/adhkar/Bridge;)Landroid/app/Activity;

    move-result-object v0

    const-string v1, "\u062a\u0639\u0630\u0651\u0631 \u062a\u062c\u0647\u064a\u0632 \u0627\u0644\u0635\u0648\u062a. \u062a\u0623\u0643\u062f \u0645\u0646 \u0627\u0644\u0625\u0646\u062a\u0631\u0646\u062a"

    const/4 v2, 0x1

    invoke-static {v0, v1, v2}, Landroid/widget/Toast;->makeText(Landroid/content/Context;Ljava/lang/CharSequence;I)Landroid/widget/Toast;

    move-result-object v0

    invoke-virtual {v0}, Landroid/widget/Toast;->show()V
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    :catch_0
    return-void
.end method
