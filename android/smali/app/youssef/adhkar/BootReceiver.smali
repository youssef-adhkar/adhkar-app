.class public Lapp/youssef/adhkar/BootReceiver;
.super Landroid/content/BroadcastReceiver;
.source "BootReceiver.java"


# direct methods
.method public constructor <init>()V
    .locals 0

    .line 7
    invoke-direct {p0}, Landroid/content/BroadcastReceiver;-><init>()V

    return-void
.end method


# virtual methods
.method public onReceive(Landroid/content/Context;Landroid/content/Intent;)V
    .locals 0

    .line 10
    invoke-static {p1}, Lapp/youssef/adhkar/Notifications;->ensureChannels(Landroid/content/Context;)V

    .line 11
    invoke-static {p1}, Lapp/youssef/adhkar/Scheduler;->scheduleNext(Landroid/content/Context;)V

    return-void
.end method
