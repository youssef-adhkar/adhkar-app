.class Lapp/youssef/adhkar/Bridge$18;
.super Ljava/lang/Object;
.source "Bridge.java"

# interfaces
.implements Ljava/lang/Runnable;


# annotations
.annotation system Ldalvik/annotation/EnclosingMethod;
    value = Lapp/youssef/adhkar/Bridge;->fetchLocation()V
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x0
    name = null
.end annotation


# instance fields
.field final synthetic this$0:Lapp/youssef/adhkar/Bridge;

.field final synthetic val$done:[Z

.field final synthetic val$known:Landroid/location/Location;

.field final synthetic val$li:Landroid/location/LocationListener;

.field final synthetic val$lm:Landroid/location/LocationManager;


# direct methods
.method constructor <init>(Lapp/youssef/adhkar/Bridge;[ZLandroid/location/LocationManager;Landroid/location/LocationListener;Landroid/location/Location;)V
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()V"
        }
    .end annotation

    .line 734
    iput-object p1, p0, Lapp/youssef/adhkar/Bridge$18;->this$0:Lapp/youssef/adhkar/Bridge;

    iput-object p2, p0, Lapp/youssef/adhkar/Bridge$18;->val$done:[Z

    iput-object p3, p0, Lapp/youssef/adhkar/Bridge$18;->val$lm:Landroid/location/LocationManager;

    iput-object p4, p0, Lapp/youssef/adhkar/Bridge$18;->val$li:Landroid/location/LocationListener;

    iput-object p5, p0, Lapp/youssef/adhkar/Bridge$18;->val$known:Landroid/location/Location;

    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    return-void
.end method


# virtual methods
.method public run()V
    .locals 9

    .line 736
    iget-object v0, p0, Lapp/youssef/adhkar/Bridge$18;->val$done:[Z

    const/4 v1, 0x0

    aget-boolean v2, v0, v1

    if-eqz v2, :cond_0

    return-void

    :cond_0
    const/4 v2, 0x1

    .line 737
    aput-boolean v2, v0, v1

    .line 738
    :try_start_0
    iget-object v0, p0, Lapp/youssef/adhkar/Bridge$18;->val$lm:Landroid/location/LocationManager;

    iget-object v1, p0, Lapp/youssef/adhkar/Bridge$18;->val$li:Landroid/location/LocationListener;

    invoke-virtual {v0, v1}, Landroid/location/LocationManager;->removeUpdates(Landroid/location/LocationListener;)V
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 739
    :catch_0
    iget-object v0, p0, Lapp/youssef/adhkar/Bridge$18;->val$known:Landroid/location/Location;

    if-eqz v0, :cond_1

    iget-object v1, p0, Lapp/youssef/adhkar/Bridge$18;->this$0:Lapp/youssef/adhkar/Bridge;

    invoke-static {v1, v0}, Lapp/youssef/adhkar/Bridge;->-$$Nest$mdeliver(Lapp/youssef/adhkar/Bridge;Landroid/location/Location;)V

    goto :goto_0

    :cond_1
    iget-object v2, p0, Lapp/youssef/adhkar/Bridge$18;->this$0:Lapp/youssef/adhkar/Bridge;

    const-wide/16 v3, 0x0

    const-wide/16 v5, 0x0

    const-string v7, ""

    const-string v8, "none"

    invoke-static/range {v2 .. v8}, Lapp/youssef/adhkar/Bridge;->-$$Nest$mlocCallback(Lapp/youssef/adhkar/Bridge;DDLjava/lang/String;Ljava/lang/String;)V

    :goto_0
    return-void
.end method
