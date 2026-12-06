.class Lapp/youssef/adhkar/Bridge$22;
.super Ljava/lang/Object;
.source "Bridge.java"

# interfaces
.implements Ljava/lang/Runnable;


# annotations
.annotation system Ldalvik/annotation/EnclosingMethod;
    value = Lapp/youssef/adhkar/Bridge;->openBackupFile()V
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x0
    name = null
.end annotation


# instance fields
.field final synthetic this$0:Lapp/youssef/adhkar/Bridge;


# direct methods
.method constructor <init>(Lapp/youssef/adhkar/Bridge;)V
    .locals 0

    .line 895
    iput-object p1, p0, Lapp/youssef/adhkar/Bridge$22;->this$0:Lapp/youssef/adhkar/Bridge;

    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    return-void
.end method


# virtual methods
.method public run()V
    .locals 1

    .line 896
    :try_start_0
    iget-object v0, p0, Lapp/youssef/adhkar/Bridge$22;->this$0:Lapp/youssef/adhkar/Bridge;

    invoke-static {v0}, Lapp/youssef/adhkar/Bridge;->-$$Nest$fgetact(Lapp/youssef/adhkar/Bridge;)Landroid/app/Activity;

    move-result-object v0

    check-cast v0, Lapp/youssef/adhkar/MainActivity;

    invoke-virtual {v0}, Lapp/youssef/adhkar/MainActivity;->openBackupFile()V
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    :catch_0
    return-void
.end method
