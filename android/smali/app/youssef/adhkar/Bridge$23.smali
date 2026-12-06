.class Lapp/youssef/adhkar/Bridge$23;
.super Ljava/lang/Object;
.source "Bridge.java"

# interfaces
.implements Ljava/lang/Runnable;


# annotations
.annotation system Ldalvik/annotation/EnclosingMethod;
    value = Lapp/youssef/adhkar/Bridge;->compass(Z)V
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x0
    name = null
.end annotation


# instance fields
.field final synthetic this$0:Lapp/youssef/adhkar/Bridge;

.field final synthetic val$on:Z


# direct methods
.method constructor <init>(Lapp/youssef/adhkar/Bridge;Z)V
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()V"
        }
    .end annotation

    .line 902
    iput-object p1, p0, Lapp/youssef/adhkar/Bridge$23;->this$0:Lapp/youssef/adhkar/Bridge;

    iput-boolean p2, p0, Lapp/youssef/adhkar/Bridge$23;->val$on:Z

    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    return-void
.end method


# virtual methods
.method public run()V
    .locals 5

    .line 905
    :try_start_0
    iget-object v0, p0, Lapp/youssef/adhkar/Bridge$23;->this$0:Lapp/youssef/adhkar/Bridge;

    invoke-static {v0}, Lapp/youssef/adhkar/Bridge;->-$$Nest$fgetsm(Lapp/youssef/adhkar/Bridge;)Landroid/hardware/SensorManager;

    move-result-object v0

    if-nez v0, :cond_0

    iget-object v0, p0, Lapp/youssef/adhkar/Bridge$23;->this$0:Lapp/youssef/adhkar/Bridge;

    invoke-static {v0}, Lapp/youssef/adhkar/Bridge;->-$$Nest$fgetact(Lapp/youssef/adhkar/Bridge;)Landroid/app/Activity;

    move-result-object v1

    const-string v2, "sensor"

    invoke-virtual {v1, v2}, Landroid/app/Activity;->getSystemService(Ljava/lang/String;)Ljava/lang/Object;

    move-result-object v1

    check-cast v1, Landroid/hardware/SensorManager;

    invoke-static {v0, v1}, Lapp/youssef/adhkar/Bridge;->-$$Nest$fputsm(Lapp/youssef/adhkar/Bridge;Landroid/hardware/SensorManager;)V

    .line 906
    :cond_0
    iget-object v0, p0, Lapp/youssef/adhkar/Bridge$23;->this$0:Lapp/youssef/adhkar/Bridge;

    invoke-static {v0}, Lapp/youssef/adhkar/Bridge;->-$$Nest$fgetsm(Lapp/youssef/adhkar/Bridge;)Landroid/hardware/SensorManager;

    move-result-object v0

    if-nez v0, :cond_1

    return-void

    .line 907
    :cond_1
    iget-boolean v0, p0, Lapp/youssef/adhkar/Bridge$23;->val$on:Z

    if-eqz v0, :cond_5

    .line 908
    iget-object v0, p0, Lapp/youssef/adhkar/Bridge$23;->this$0:Lapp/youssef/adhkar/Bridge;

    invoke-static {v0}, Lapp/youssef/adhkar/Bridge;->-$$Nest$fgetsel(Lapp/youssef/adhkar/Bridge;)Landroid/hardware/SensorEventListener;

    move-result-object v0

    if-eqz v0, :cond_2

    return-void

    .line 909
    :cond_2
    iget-object v0, p0, Lapp/youssef/adhkar/Bridge$23;->this$0:Lapp/youssef/adhkar/Bridge;

    invoke-static {v0}, Lapp/youssef/adhkar/Bridge;->-$$Nest$fgetsm(Lapp/youssef/adhkar/Bridge;)Landroid/hardware/SensorManager;

    move-result-object v0

    const/16 v1, 0xb

    invoke-virtual {v0, v1}, Landroid/hardware/SensorManager;->getDefaultSensor(I)Landroid/hardware/Sensor;

    move-result-object v0

    const/4 v1, 0x3

    if-nez v0, :cond_3

    .line 910
    iget-object v0, p0, Lapp/youssef/adhkar/Bridge$23;->this$0:Lapp/youssef/adhkar/Bridge;

    invoke-static {v0}, Lapp/youssef/adhkar/Bridge;->-$$Nest$fgetsm(Lapp/youssef/adhkar/Bridge;)Landroid/hardware/SensorManager;

    move-result-object v0

    invoke-virtual {v0, v1}, Landroid/hardware/SensorManager;->getDefaultSensor(I)Landroid/hardware/Sensor;

    move-result-object v0

    :cond_3
    if-nez v0, :cond_4

    return-void

    :cond_4
    const/16 v2, 0x9

    new-array v2, v2, [F

    new-array v1, v1, [F

    .line 914
    iget-object v3, p0, Lapp/youssef/adhkar/Bridge$23;->this$0:Lapp/youssef/adhkar/Bridge;

    new-instance v4, Lapp/youssef/adhkar/Bridge$23$1;

    invoke-direct {v4, p0, v2, v1}, Lapp/youssef/adhkar/Bridge$23$1;-><init>(Lapp/youssef/adhkar/Bridge$23;[F[F)V

    invoke-static {v3, v4}, Lapp/youssef/adhkar/Bridge;->-$$Nest$fputsel(Lapp/youssef/adhkar/Bridge;Landroid/hardware/SensorEventListener;)V

    .line 933
    iget-object v1, p0, Lapp/youssef/adhkar/Bridge$23;->this$0:Lapp/youssef/adhkar/Bridge;

    invoke-static {v1}, Lapp/youssef/adhkar/Bridge;->-$$Nest$fgetsm(Lapp/youssef/adhkar/Bridge;)Landroid/hardware/SensorManager;

    move-result-object v1

    iget-object v2, p0, Lapp/youssef/adhkar/Bridge$23;->this$0:Lapp/youssef/adhkar/Bridge;

    invoke-static {v2}, Lapp/youssef/adhkar/Bridge;->-$$Nest$fgetsel(Lapp/youssef/adhkar/Bridge;)Landroid/hardware/SensorEventListener;

    move-result-object v2

    const/4 v3, 0x2

    invoke-virtual {v1, v2, v0, v3}, Landroid/hardware/SensorManager;->registerListener(Landroid/hardware/SensorEventListener;Landroid/hardware/Sensor;I)Z

    goto :goto_0

    .line 934
    :cond_5
    iget-object v0, p0, Lapp/youssef/adhkar/Bridge$23;->this$0:Lapp/youssef/adhkar/Bridge;

    invoke-static {v0}, Lapp/youssef/adhkar/Bridge;->-$$Nest$fgetsel(Lapp/youssef/adhkar/Bridge;)Landroid/hardware/SensorEventListener;

    move-result-object v0

    if-eqz v0, :cond_6

    .line 935
    iget-object v0, p0, Lapp/youssef/adhkar/Bridge$23;->this$0:Lapp/youssef/adhkar/Bridge;

    invoke-static {v0}, Lapp/youssef/adhkar/Bridge;->-$$Nest$fgetsm(Lapp/youssef/adhkar/Bridge;)Landroid/hardware/SensorManager;

    move-result-object v0

    iget-object v1, p0, Lapp/youssef/adhkar/Bridge$23;->this$0:Lapp/youssef/adhkar/Bridge;

    invoke-static {v1}, Lapp/youssef/adhkar/Bridge;->-$$Nest$fgetsel(Lapp/youssef/adhkar/Bridge;)Landroid/hardware/SensorEventListener;

    move-result-object v1

    invoke-virtual {v0, v1}, Landroid/hardware/SensorManager;->unregisterListener(Landroid/hardware/SensorEventListener;)V

    .line 936
    iget-object v0, p0, Lapp/youssef/adhkar/Bridge$23;->this$0:Lapp/youssef/adhkar/Bridge;

    const/4 v1, 0x0

    invoke-static {v0, v1}, Lapp/youssef/adhkar/Bridge;->-$$Nest$fputsel(Lapp/youssef/adhkar/Bridge;Landroid/hardware/SensorEventListener;)V
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    :catch_0
    :cond_6
    :goto_0
    return-void
.end method
