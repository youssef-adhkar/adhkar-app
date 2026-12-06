.class Lapp/youssef/adhkar/Bridge$17;
.super Ljava/lang/Object;
.source "Bridge.java"

# interfaces
.implements Landroid/location/LocationListener;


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

.field final synthetic val$lm:Landroid/location/LocationManager;


# direct methods
.method constructor <init>(Lapp/youssef/adhkar/Bridge;[ZLandroid/location/LocationManager;)V
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()V"
        }
    .end annotation

    .line 721
    iput-object p1, p0, Lapp/youssef/adhkar/Bridge$17;->this$0:Lapp/youssef/adhkar/Bridge;

    iput-object p2, p0, Lapp/youssef/adhkar/Bridge$17;->val$done:[Z

    iput-object p3, p0, Lapp/youssef/adhkar/Bridge$17;->val$lm:Landroid/location/LocationManager;

    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    return-void
.end method


# virtual methods
.method finish(Landroid/location/Location;)V
    .locals 3

    .line 727
    iget-object v0, p0, Lapp/youssef/adhkar/Bridge$17;->val$done:[Z

    const/4 v1, 0x0

    aget-boolean v2, v0, v1

    if-eqz v2, :cond_0

    return-void

    :cond_0
    const/4 v2, 0x1

    .line 728
    aput-boolean v2, v0, v1

    .line 729
    :try_start_0
    iget-object v0, p0, Lapp/youssef/adhkar/Bridge$17;->val$lm:Landroid/location/LocationManager;

    invoke-virtual {v0, p0}, Landroid/location/LocationManager;->removeUpdates(Landroid/location/LocationListener;)V
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 730
    :catch_0
    iget-object v0, p0, Lapp/youssef/adhkar/Bridge$17;->this$0:Lapp/youssef/adhkar/Bridge;

    invoke-static {v0, p1}, Lapp/youssef/adhkar/Bridge;->-$$Nest$mdeliver(Lapp/youssef/adhkar/Bridge;Landroid/location/Location;)V

    return-void
.end method

.method public onLocationChanged(Landroid/location/Location;)V
    .locals 0

    .line 722
    invoke-virtual {p0, p1}, Lapp/youssef/adhkar/Bridge$17;->finish(Landroid/location/Location;)V

    return-void
.end method

.method public onProviderDisabled(Ljava/lang/String;)V
    .locals 0

    return-void
.end method

.method public onProviderEnabled(Ljava/lang/String;)V
    .locals 0

    return-void
.end method

.method public onStatusChanged(Ljava/lang/String;ILandroid/os/Bundle;)V
    .locals 0

    return-void
.end method
