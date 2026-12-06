.class Lapp/youssef/adhkar/Bridge$23$1;
.super Ljava/lang/Object;
.source "Bridge.java"

# interfaces
.implements Landroid/hardware/SensorEventListener;


# annotations
.annotation system Ldalvik/annotation/EnclosingMethod;
    value = Lapp/youssef/adhkar/Bridge$23;->run()V
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x0
    name = null
.end annotation


# instance fields
.field final synthetic this$1:Lapp/youssef/adhkar/Bridge$23;

.field final synthetic val$orient:[F

.field final synthetic val$rot:[F


# direct methods
.method constructor <init>(Lapp/youssef/adhkar/Bridge$23;[F[F)V
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()V"
        }
    .end annotation

    .line 914
    iput-object p1, p0, Lapp/youssef/adhkar/Bridge$23$1;->this$1:Lapp/youssef/adhkar/Bridge$23;

    iput-object p2, p0, Lapp/youssef/adhkar/Bridge$23$1;->val$rot:[F

    iput-object p3, p0, Lapp/youssef/adhkar/Bridge$23$1;->val$orient:[F

    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    return-void
.end method


# virtual methods
.method public onAccuracyChanged(Landroid/hardware/Sensor;I)V
    .locals 0

    return-void
.end method

.method public onSensorChanged(Landroid/hardware/SensorEvent;)V
    .locals 4

    const-string v0, "App.setHeading("

    .line 918
    :try_start_0
    iget-object v1, p1, Landroid/hardware/SensorEvent;->sensor:Landroid/hardware/Sensor;

    invoke-virtual {v1}, Landroid/hardware/Sensor;->getType()I

    move-result v1

    const/16 v2, 0xb

    const/4 v3, 0x0

    if-ne v1, v2, :cond_0

    .line 919
    iget-object v1, p0, Lapp/youssef/adhkar/Bridge$23$1;->val$rot:[F

    iget-object p1, p1, Landroid/hardware/SensorEvent;->values:[F

    invoke-static {v1, p1}, Landroid/hardware/SensorManager;->getRotationMatrixFromVector([F[F)V

    .line 920
    iget-object p1, p0, Lapp/youssef/adhkar/Bridge$23$1;->val$rot:[F

    iget-object v1, p0, Lapp/youssef/adhkar/Bridge$23$1;->val$orient:[F

    invoke-static {p1, v1}, Landroid/hardware/SensorManager;->getOrientation([F[F)[F

    .line 921
    iget-object p1, p0, Lapp/youssef/adhkar/Bridge$23$1;->val$orient:[F

    aget p1, p1, v3

    float-to-double v1, p1

    invoke-static {v1, v2}, Ljava/lang/Math;->toDegrees(D)D

    move-result-wide v1

    double-to-float p1, v1

    goto :goto_0

    .line 923
    :cond_0
    iget-object p1, p1, Landroid/hardware/SensorEvent;->values:[F

    aget p1, p1, v3

    :goto_0
    const/high16 v1, 0x43b40000    # 360.0f

    add-float/2addr p1, v1

    rem-float/2addr p1, v1

    .line 926
    sget-object v1, Lapp/youssef/adhkar/MainActivity;->WEB:Landroid/webkit/WebView;

    if-eqz v1, :cond_1

    .line 927
    sget-object v1, Lapp/youssef/adhkar/MainActivity;->WEB:Landroid/webkit/WebView;

    new-instance v2, Ljava/lang/StringBuilder;

    invoke-direct {v2, v0}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    invoke-virtual {v2, p1}, Ljava/lang/StringBuilder;->append(F)Ljava/lang/StringBuilder;

    const-string p1, ")"

    invoke-virtual {v2, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    invoke-virtual {v2}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    move-result-object p1

    const/4 v0, 0x0

    invoke-virtual {v1, p1, v0}, Landroid/webkit/WebView;->evaluateJavascript(Ljava/lang/String;Landroid/webkit/ValueCallback;)V
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    :catch_0
    :cond_1
    return-void
.end method
