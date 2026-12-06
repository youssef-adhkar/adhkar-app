.class Lapp/youssef/adhkar/Bridge$16;
.super Ljava/lang/Object;
.source "Bridge.java"

# interfaces
.implements Ljava/lang/Runnable;


# annotations
.annotation system Ldalvik/annotation/EnclosingMethod;
    value = Lapp/youssef/adhkar/Bridge;->deviceLoc()V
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

    .line 692
    iput-object p1, p0, Lapp/youssef/adhkar/Bridge$16;->this$0:Lapp/youssef/adhkar/Bridge;

    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    return-void
.end method


# virtual methods
.method public run()V
    .locals 10

    .line 694
    iget-object v0, p0, Lapp/youssef/adhkar/Bridge$16;->this$0:Lapp/youssef/adhkar/Bridge;

    invoke-static {v0}, Lapp/youssef/adhkar/Bridge;->-$$Nest$fgetact(Lapp/youssef/adhkar/Bridge;)Landroid/app/Activity;

    move-result-object v0

    const-string v1, "android.permission.ACCESS_COARSE_LOCATION"

    invoke-virtual {v0, v1}, Landroid/app/Activity;->checkSelfPermission(Ljava/lang/String;)I

    move-result v0

    if-eqz v0, :cond_0

    .line 695
    :try_start_0
    iget-object v0, p0, Lapp/youssef/adhkar/Bridge$16;->this$0:Lapp/youssef/adhkar/Bridge;

    invoke-static {v0}, Lapp/youssef/adhkar/Bridge;->-$$Nest$fgetact(Lapp/youssef/adhkar/Bridge;)Landroid/app/Activity;

    move-result-object v0

    const/4 v2, 0x2

    new-array v2, v2, [Ljava/lang/String;

    const/4 v3, 0x0

    aput-object v1, v2, v3

    const-string v1, "android.permission.ACCESS_FINE_LOCATION"

    const/4 v3, 0x1

    aput-object v1, v2, v3

    const/16 v1, 0x1267

    invoke-virtual {v0, v2, v1}, Landroid/app/Activity;->requestPermissions([Ljava/lang/String;I)V
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    goto :goto_0

    .line 696
    :catch_0
    iget-object v3, p0, Lapp/youssef/adhkar/Bridge$16;->this$0:Lapp/youssef/adhkar/Bridge;

    const-wide/16 v4, 0x0

    const-wide/16 v6, 0x0

    const-string v8, ""

    const-string v9, "perm"

    invoke-static/range {v3 .. v9}, Lapp/youssef/adhkar/Bridge;->-$$Nest$mlocCallback(Lapp/youssef/adhkar/Bridge;DDLjava/lang/String;Ljava/lang/String;)V

    :goto_0
    return-void

    .line 699
    :cond_0
    iget-object v0, p0, Lapp/youssef/adhkar/Bridge$16;->this$0:Lapp/youssef/adhkar/Bridge;

    invoke-static {v0}, Lapp/youssef/adhkar/Bridge;->-$$Nest$mfetchLocation(Lapp/youssef/adhkar/Bridge;)V

    return-void
.end method
