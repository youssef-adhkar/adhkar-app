.class Lapp/youssef/adhkar/MainActivity$4;
.super Ljava/lang/Object;
.source "MainActivity.java"

# interfaces
.implements Landroid/webkit/ValueCallback;


# annotations
.annotation system Ldalvik/annotation/EnclosingMethod;
    value = Lapp/youssef/adhkar/MainActivity;->onBackPressed()V
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x0
    name = null
.end annotation

.annotation system Ldalvik/annotation/Signature;
    value = {
        "Ljava/lang/Object;",
        "Landroid/webkit/ValueCallback<",
        "Ljava/lang/String;",
        ">;"
    }
.end annotation


# instance fields
.field final synthetic this$0:Lapp/youssef/adhkar/MainActivity;

.field final synthetic val$now:J


# direct methods
.method constructor <init>(Lapp/youssef/adhkar/MainActivity;J)V
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()V"
        }
    .end annotation

    .line 214
    iput-object p1, p0, Lapp/youssef/adhkar/MainActivity$4;->this$0:Lapp/youssef/adhkar/MainActivity;

    iput-wide p2, p0, Lapp/youssef/adhkar/MainActivity$4;->val$now:J

    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    return-void
.end method


# virtual methods
.method public bridge synthetic onReceiveValue(Ljava/lang/Object;)V
    .locals 0

    .line 214
    check-cast p1, Ljava/lang/String;

    invoke-virtual {p0, p1}, Lapp/youssef/adhkar/MainActivity$4;->onReceiveValue(Ljava/lang/String;)V

    return-void
.end method

.method public onReceiveValue(Ljava/lang/String;)V
    .locals 4

    if-eqz p1, :cond_0

    const-string v0, "true"

    .line 216
    invoke-virtual {p1, v0}, Ljava/lang/String;->indexOf(Ljava/lang/String;)I

    move-result p1

    if-ltz p1, :cond_0

    return-void

    .line 217
    :cond_0
    iget-wide v0, p0, Lapp/youssef/adhkar/MainActivity$4;->val$now:J

    iget-object p1, p0, Lapp/youssef/adhkar/MainActivity$4;->this$0:Lapp/youssef/adhkar/MainActivity;

    invoke-static {p1}, Lapp/youssef/adhkar/MainActivity;->-$$Nest$fgetlastBack(Lapp/youssef/adhkar/MainActivity;)J

    move-result-wide v2

    sub-long/2addr v0, v2

    const-wide/16 v2, 0x7d0

    cmp-long p1, v0, v2

    if-gez p1, :cond_1

    iget-object p1, p0, Lapp/youssef/adhkar/MainActivity$4;->this$0:Lapp/youssef/adhkar/MainActivity;

    invoke-virtual {p1}, Lapp/youssef/adhkar/MainActivity;->finish()V

    goto :goto_0

    .line 219
    :cond_1
    iget-object p1, p0, Lapp/youssef/adhkar/MainActivity$4;->this$0:Lapp/youssef/adhkar/MainActivity;

    iget-wide v0, p0, Lapp/youssef/adhkar/MainActivity$4;->val$now:J

    invoke-static {p1, v0, v1}, Lapp/youssef/adhkar/MainActivity;->-$$Nest$fputlastBack(Lapp/youssef/adhkar/MainActivity;J)V

    .line 220
    :try_start_0
    iget-object p1, p0, Lapp/youssef/adhkar/MainActivity$4;->this$0:Lapp/youssef/adhkar/MainActivity;

    const-string v0, "\u0627\u0636\u063a\u0637 \u0631\u062c\u0648\u0639 \u0645\u0631\u0629 \u0623\u062e\u0631\u0649 \u0644\u0644\u062e\u0631\u0648\u062c"

    const/4 v1, 0x0

    invoke-static {p1, v0, v1}, Landroid/widget/Toast;->makeText(Landroid/content/Context;Ljava/lang/CharSequence;I)Landroid/widget/Toast;

    move-result-object p1

    invoke-virtual {p1}, Landroid/widget/Toast;->show()V
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    :catch_0
    :goto_0
    return-void
.end method
