.class Lapp/youssef/adhkar/Bridge$21;
.super Ljava/lang/Object;
.source "Bridge.java"

# interfaces
.implements Ljava/lang/Runnable;


# annotations
.annotation system Ldalvik/annotation/EnclosingMethod;
    value = Lapp/youssef/adhkar/Bridge;->saveBackupFile(Ljava/lang/String;)V
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x0
    name = null
.end annotation


# instance fields
.field final synthetic this$0:Lapp/youssef/adhkar/Bridge;

.field final synthetic val$json:Ljava/lang/String;


# direct methods
.method constructor <init>(Lapp/youssef/adhkar/Bridge;Ljava/lang/String;)V
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()V"
        }
    .end annotation

    .line 888
    iput-object p1, p0, Lapp/youssef/adhkar/Bridge$21;->this$0:Lapp/youssef/adhkar/Bridge;

    iput-object p2, p0, Lapp/youssef/adhkar/Bridge$21;->val$json:Ljava/lang/String;

    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    return-void
.end method


# virtual methods
.method public run()V
    .locals 2

    .line 889
    :try_start_0
    iget-object v0, p0, Lapp/youssef/adhkar/Bridge$21;->this$0:Lapp/youssef/adhkar/Bridge;

    invoke-static {v0}, Lapp/youssef/adhkar/Bridge;->-$$Nest$fgetact(Lapp/youssef/adhkar/Bridge;)Landroid/app/Activity;

    move-result-object v0

    check-cast v0, Lapp/youssef/adhkar/MainActivity;

    iget-object v1, p0, Lapp/youssef/adhkar/Bridge$21;->val$json:Ljava/lang/String;

    invoke-virtual {v0, v1}, Lapp/youssef/adhkar/MainActivity;->saveBackupFile(Ljava/lang/String;)V
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    :catch_0
    return-void
.end method
