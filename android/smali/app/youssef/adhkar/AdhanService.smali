.class public Lapp/youssef/adhkar/AdhanService;
.super Landroid/app/Service;
.source "AdhanService.java"


# static fields
.field public static final CH_ADHAN_FG:Ljava/lang/String; = "adhan_fg"

.field private static final FG_ID:I = 0x38e

.field private static player:Landroid/media/MediaPlayer;


# direct methods
.method static bridge synthetic -$$Nest$sfputplayer(Landroid/media/MediaPlayer;)V
    .locals 0

    sput-object p0, Lapp/youssef/adhkar/AdhanService;->player:Landroid/media/MediaPlayer;

    return-void
.end method

.method public constructor <init>()V
    .locals 0

    .line 15
    invoke-direct {p0}, Landroid/app/Service;-><init>()V

    return-void
.end method

.method private buildNotification(ILjava/lang/String;J)Landroid/app/Notification;
    .locals 8

    const-string v0, "notification"

    .line 75
    invoke-virtual {p0, v0}, Lapp/youssef/adhkar/AdhanService;->getSystemService(Ljava/lang/String;)Ljava/lang/Object;

    move-result-object v0

    check-cast v0, Landroid/app/NotificationManager;

    .line 76
    sget v1, Landroid/os/Build$VERSION;->SDK_INT:I

    const-string v2, "adhan_fg"

    const/4 v3, 0x0

    const/16 v4, 0x1a

    if-lt v1, v4, :cond_0

    if-eqz v0, :cond_0

    .line 77
    new-instance v1, Landroid/app/NotificationChannel;

    const-string v5, "\u0627\u0644\u0623\u0630\u0627\u0646 \u0627\u0644\u0622\u0646"

    const/4 v6, 0x4

    invoke-direct {v1, v2, v5, v6}, Landroid/app/NotificationChannel;-><init>(Ljava/lang/String;Ljava/lang/CharSequence;I)V

    const-string v5, "\u0634\u0627\u0634\u0629 \u0627\u0644\u0623\u0630\u0627\u0646 \u0648\u0635\u0648\u062a\u0647"

    .line 78
    invoke-virtual {v1, v5}, Landroid/app/NotificationChannel;->setDescription(Ljava/lang/String;)V

    const/4 v5, 0x0

    .line 79
    invoke-virtual {v1, v5, v5}, Landroid/app/NotificationChannel;->setSound(Landroid/net/Uri;Landroid/media/AudioAttributes;)V

    .line 80
    invoke-virtual {v1, v3}, Landroid/app/NotificationChannel;->enableVibration(Z)V

    .line 81
    invoke-virtual {v1, v3}, Landroid/app/NotificationChannel;->setShowBadge(Z)V

    .line 82
    invoke-virtual {v0, v1}, Landroid/app/NotificationManager;->createNotificationChannel(Landroid/app/NotificationChannel;)V

    .line 84
    :cond_0
    new-instance v0, Landroid/content/Intent;

    const-class v1, Lapp/youssef/adhkar/AdhanActivity;

    invoke-direct {v0, p0, v1}, Landroid/content/Intent;-><init>(Landroid/content/Context;Ljava/lang/Class;)V

    const/high16 v1, 0x14000000

    .line 85
    invoke-virtual {v0, v1}, Landroid/content/Intent;->setFlags(I)Landroid/content/Intent;

    const-string v1, "pi"

    .line 86
    invoke-virtual {v0, v1, p1}, Landroid/content/Intent;->putExtra(Ljava/lang/String;I)Landroid/content/Intent;

    const-string v5, "pn"

    .line 87
    invoke-virtual {v0, v5, p2}, Landroid/content/Intent;->putExtra(Ljava/lang/String;Ljava/lang/String;)Landroid/content/Intent;

    const-string v6, "ts"

    .line 88
    invoke-virtual {v0, v6, p3, p4}, Landroid/content/Intent;->putExtra(Ljava/lang/String;J)Landroid/content/Intent;

    const/16 p3, 0x3b6

    const/high16 p4, 0xc000000

    .line 91
    invoke-static {p0, p3, v0, p4}, Landroid/app/PendingIntent;->getActivity(Landroid/content/Context;ILandroid/content/Intent;I)Landroid/app/PendingIntent;

    move-result-object p3

    .line 94
    sget v0, Landroid/os/Build$VERSION;->SDK_INT:I

    if-lt v0, v4, :cond_1

    new-instance v0, Landroid/app/Notification$Builder;

    invoke-direct {v0, p0, v2}, Landroid/app/Notification$Builder;-><init>(Landroid/content/Context;Ljava/lang/String;)V

    goto :goto_0

    .line 95
    :cond_1
    new-instance v0, Landroid/app/Notification$Builder;

    invoke-direct {v0, p0}, Landroid/app/Notification$Builder;-><init>(Landroid/content/Context;)V

    :goto_0
    const v2, 0x7f020004

    .line 96
    invoke-virtual {v0, v2}, Landroid/app/Notification$Builder;->setSmallIcon(I)Landroid/app/Notification$Builder;

    if-eqz p2, :cond_2

    .line 97
    new-instance v6, Ljava/lang/StringBuilder;

    const-string v7, "\u0627\u0644\u0623\u0630\u0627\u0646 \u2014 "

    invoke-direct {v6, v7}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    invoke-virtual {v6, p2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    invoke-virtual {v6}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    move-result-object v6

    goto :goto_1

    :cond_2
    const-string v6, "\u0627\u0644\u0623\u0630\u0627\u0646"

    :goto_1
    invoke-virtual {v0, v6}, Landroid/app/Notification$Builder;->setContentTitle(Ljava/lang/CharSequence;)Landroid/app/Notification$Builder;

    const-string v6, "\u062d\u0627\u0646 \u0648\u0642\u062a \u0627\u0644\u0635\u0644\u0627\u0629\u060c \u062a\u0642\u0628\u0651\u0644 \u0627\u0644\u0644\u0647"

    .line 98
    invoke-virtual {v0, v6}, Landroid/app/Notification$Builder;->setContentText(Ljava/lang/CharSequence;)Landroid/app/Notification$Builder;

    .line 99
    invoke-virtual {v0, p3}, Landroid/app/Notification$Builder;->setContentIntent(Landroid/app/PendingIntent;)Landroid/app/Notification$Builder;

    const/4 v6, 0x1

    .line 100
    invoke-virtual {v0, v6}, Landroid/app/Notification$Builder;->setOngoing(Z)Landroid/app/Notification$Builder;

    .line 101
    invoke-virtual {v0, v3}, Landroid/app/Notification$Builder;->setShowWhen(Z)Landroid/app/Notification$Builder;

    const-string v3, "alarm"

    .line 102
    invoke-virtual {v0, v3}, Landroid/app/Notification$Builder;->setCategory(Ljava/lang/String;)Landroid/app/Notification$Builder;

    .line 103
    :try_start_0
    invoke-virtual {v0, p3, v6}, Landroid/app/Notification$Builder;->setFullScreenIntent(Landroid/app/PendingIntent;Z)Landroid/app/Notification$Builder;
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 104
    :catch_0
    sget p3, Landroid/os/Build$VERSION;->SDK_INT:I

    if-ge p3, v4, :cond_3

    const/4 p3, 0x2

    invoke-virtual {v0, p3}, Landroid/app/Notification$Builder;->setPriority(I)Landroid/app/Notification$Builder;

    .line 106
    :cond_3
    :try_start_1
    new-instance p3, Landroid/content/Intent;

    const-class v3, Lapp/youssef/adhkar/PrayerActionReceiver;

    invoke-direct {p3, p0, v3}, Landroid/content/Intent;-><init>(Landroid/content/Context;Ljava/lang/Class;)V

    const-string v3, "app.youssef.adhkar.PRAYED"

    .line 107
    invoke-virtual {p3, v3}, Landroid/content/Intent;->setAction(Ljava/lang/String;)Landroid/content/Intent;

    .line 108
    invoke-virtual {p3, v1, p1}, Landroid/content/Intent;->putExtra(Ljava/lang/String;I)Landroid/content/Intent;
    :try_end_1
    .catch Ljava/lang/Exception; {:try_start_1 .. :try_end_1} :catch_1

    const-string v3, ""

    if-nez p2, :cond_4

    move-object v4, v3

    goto :goto_2

    :cond_4
    move-object v4, p2

    .line 109
    :goto_2
    :try_start_2
    invoke-virtual {p3, v5, v4}, Landroid/content/Intent;->putExtra(Ljava/lang/String;Ljava/lang/String;)Landroid/content/Intent;

    .line 112
    rem-int/lit8 v4, p1, 0x28

    add-int/lit16 v4, v4, 0xa28

    invoke-static {p0, v4, p3, p4}, Landroid/app/PendingIntent;->getBroadcast(Landroid/content/Context;ILandroid/content/Intent;I)Landroid/app/PendingIntent;

    move-result-object p3

    .line 114
    new-instance v4, Landroid/content/Intent;

    const-class v6, Lapp/youssef/adhkar/PrayerActionReceiver;

    invoke-direct {v4, p0, v6}, Landroid/content/Intent;-><init>(Landroid/content/Context;Ljava/lang/Class;)V

    const-string v6, "app.youssef.adhkar.PRAYER_SNOOZE"

    .line 115
    invoke-virtual {v4, v6}, Landroid/content/Intent;->setAction(Ljava/lang/String;)Landroid/content/Intent;

    .line 116
    invoke-virtual {v4, v1, p1}, Landroid/content/Intent;->putExtra(Ljava/lang/String;I)Landroid/content/Intent;

    if-nez p2, :cond_5

    move-object p2, v3

    .line 117
    :cond_5
    invoke-virtual {v4, v5, p2}, Landroid/content/Intent;->putExtra(Ljava/lang/String;Ljava/lang/String;)Landroid/content/Intent;

    .line 118
    rem-int/lit8 p1, p1, 0x28

    add-int/lit16 p1, p1, 0xa8c

    invoke-static {p0, p1, v4, p4}, Landroid/app/PendingIntent;->getBroadcast(Landroid/content/Context;ILandroid/content/Intent;I)Landroid/app/PendingIntent;

    move-result-object p1

    .line 120
    new-instance p2, Landroid/app/Notification$Action$Builder;

    const-string p4, "\u0635\u0644\u064a\u062a"

    invoke-direct {p2, v2, p4, p3}, Landroid/app/Notification$Action$Builder;-><init>(ILjava/lang/CharSequence;Landroid/app/PendingIntent;)V

    invoke-virtual {p2}, Landroid/app/Notification$Action$Builder;->build()Landroid/app/Notification$Action;

    move-result-object p2

    invoke-virtual {v0, p2}, Landroid/app/Notification$Builder;->addAction(Landroid/app/Notification$Action;)Landroid/app/Notification$Builder;

    .line 121
    new-instance p2, Landroid/app/Notification$Action$Builder;

    const-string p3, "\u0641\u0643\u0631\u0646\u064a \u0628\u0639\u062f \u0661\u0660 \u062f\u0642\u0627\u064a\u0642"

    invoke-direct {p2, v2, p3, p1}, Landroid/app/Notification$Action$Builder;-><init>(ILjava/lang/CharSequence;Landroid/app/PendingIntent;)V

    invoke-virtual {p2}, Landroid/app/Notification$Action$Builder;->build()Landroid/app/Notification$Action;

    move-result-object p1

    invoke-virtual {v0, p1}, Landroid/app/Notification$Builder;->addAction(Landroid/app/Notification$Action;)Landroid/app/Notification$Builder;
    :try_end_2
    .catch Ljava/lang/Exception; {:try_start_2 .. :try_end_2} :catch_1

    .line 123
    :catch_1
    invoke-virtual {v0}, Landroid/app/Notification$Builder;->build()Landroid/app/Notification;

    move-result-object p1

    return-object p1
.end method

.method public static playing()Z
    .locals 2

    const/4 v0, 0x0

    .line 40
    :try_start_0
    sget-object v1, Lapp/youssef/adhkar/AdhanService;->player:Landroid/media/MediaPlayer;

    if-eqz v1, :cond_0

    invoke-virtual {v1}, Landroid/media/MediaPlayer;->isPlaying()Z

    move-result v1
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    if-eqz v1, :cond_0

    const/4 v0, 0x1

    :catch_0
    :cond_0
    return v0
.end method

.method public static start(Landroid/content/Context;ILjava/lang/String;J)V
    .locals 2

    .line 23
    :try_start_0
    new-instance v0, Landroid/content/Intent;

    const-class v1, Lapp/youssef/adhkar/AdhanService;

    invoke-direct {v0, p0, v1}, Landroid/content/Intent;-><init>(Landroid/content/Context;Ljava/lang/Class;)V

    const-string v1, "pi"

    .line 24
    invoke-virtual {v0, v1, p1}, Landroid/content/Intent;->putExtra(Ljava/lang/String;I)Landroid/content/Intent;

    const-string p1, "pn"

    .line 25
    invoke-virtual {v0, p1, p2}, Landroid/content/Intent;->putExtra(Ljava/lang/String;Ljava/lang/String;)Landroid/content/Intent;

    const-string p1, "ts"

    .line 26
    invoke-virtual {v0, p1, p3, p4}, Landroid/content/Intent;->putExtra(Ljava/lang/String;J)Landroid/content/Intent;

    .line 27
    sget p1, Landroid/os/Build$VERSION;->SDK_INT:I

    const/16 p2, 0x1a

    if-lt p1, p2, :cond_0

    invoke-virtual {p0, v0}, Landroid/content/Context;->startForegroundService(Landroid/content/Intent;)Landroid/content/ComponentName;

    goto :goto_0

    .line 28
    :cond_0
    invoke-virtual {p0, v0}, Landroid/content/Context;->startService(Landroid/content/Intent;)Landroid/content/ComponentName;
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    :catch_0
    :goto_0
    return-void
.end method

.method private startAudio()V
    .locals 4

    .line 128
    :try_start_0
    sget-object v0, Lapp/youssef/adhkar/AdhanService;->player:Landroid/media/MediaPlayer;

    if-eqz v0, :cond_0

    invoke-virtual {v0}, Landroid/media/MediaPlayer;->release()V

    const/4 v0, 0x0

    sput-object v0, Lapp/youssef/adhkar/AdhanService;->player:Landroid/media/MediaPlayer;

    :cond_0
    const-string v0, "youssef"

    const/4 v1, 0x0

    .line 129
    invoke-virtual {p0, v0, v1}, Lapp/youssef/adhkar/AdhanService;->getSharedPreferences(Ljava/lang/String;I)Landroid/content/SharedPreferences;

    move-result-object v0

    const-string v1, "adhanSound"

    const/4 v2, 0x1

    .line 130
    invoke-interface {v0, v1, v2}, Landroid/content/SharedPreferences;->getBoolean(Ljava/lang/String;Z)Z

    move-result v1

    if-nez v1, :cond_1

    return-void

    :cond_1
    const-string v1, "muezzin"

    const-string v2, "0"

    .line 131
    invoke-interface {v0, v1, v2}, Landroid/content/SharedPreferences;->getString(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    move-result-object v0

    const-string v1, "1"

    .line 132
    invoke-virtual {v1, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    move-result v0

    const/high16 v1, 0x7f060000

    const v2, 0x7f060001

    if-eqz v0, :cond_2

    move v0, v2

    goto :goto_0

    :cond_2
    move v0, v1

    .line 133
    :goto_0
    invoke-static {p0, v0}, Landroid/media/MediaPlayer;->create(Landroid/content/Context;I)Landroid/media/MediaPlayer;

    move-result-object v3

    sput-object v3, Lapp/youssef/adhkar/AdhanService;->player:Landroid/media/MediaPlayer;

    if-nez v3, :cond_4

    if-ne v0, v2, :cond_3

    goto :goto_1

    :cond_3
    move v1, v2

    .line 134
    :goto_1
    invoke-static {p0, v1}, Landroid/media/MediaPlayer;->create(Landroid/content/Context;I)Landroid/media/MediaPlayer;

    move-result-object v0

    sput-object v0, Lapp/youssef/adhkar/AdhanService;->player:Landroid/media/MediaPlayer;

    .line 135
    :cond_4
    sget-object v0, Lapp/youssef/adhkar/AdhanService;->player:Landroid/media/MediaPlayer;
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    if-nez v0, :cond_5

    return-void

    .line 137
    :cond_5
    :try_start_1
    new-instance v1, Landroid/media/AudioAttributes$Builder;

    invoke-direct {v1}, Landroid/media/AudioAttributes$Builder;-><init>()V

    const/4 v2, 0x4

    .line 138
    invoke-virtual {v1, v2}, Landroid/media/AudioAttributes$Builder;->setUsage(I)Landroid/media/AudioAttributes$Builder;

    move-result-object v1

    const/4 v2, 0x2

    .line 139
    invoke-virtual {v1, v2}, Landroid/media/AudioAttributes$Builder;->setContentType(I)Landroid/media/AudioAttributes$Builder;

    move-result-object v1

    invoke-virtual {v1}, Landroid/media/AudioAttributes$Builder;->build()Landroid/media/AudioAttributes;

    move-result-object v1

    .line 137
    invoke-virtual {v0, v1}, Landroid/media/MediaPlayer;->setAudioAttributes(Landroid/media/AudioAttributes;)V
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 141
    :catchall_0
    :try_start_2
    sget-object v0, Lapp/youssef/adhkar/AdhanService;->player:Landroid/media/MediaPlayer;

    new-instance v1, Lapp/youssef/adhkar/AdhanService$1;

    invoke-direct {v1, p0}, Lapp/youssef/adhkar/AdhanService$1;-><init>(Lapp/youssef/adhkar/AdhanService;)V

    invoke-virtual {v0, v1}, Landroid/media/MediaPlayer;->setOnCompletionListener(Landroid/media/MediaPlayer$OnCompletionListener;)V

    .line 148
    sget-object v0, Lapp/youssef/adhkar/AdhanService;->player:Landroid/media/MediaPlayer;

    invoke-virtual {v0}, Landroid/media/MediaPlayer;->start()V
    :try_end_2
    .catch Ljava/lang/Exception; {:try_start_2 .. :try_end_2} :catch_0

    :catch_0
    return-void
.end method

.method public static stop(Landroid/content/Context;)V
    .locals 2

    .line 34
    :try_start_0
    sget-object v0, Lapp/youssef/adhkar/AdhanService;->player:Landroid/media/MediaPlayer;

    if-eqz v0, :cond_0

    invoke-virtual {v0}, Landroid/media/MediaPlayer;->release()V

    const/4 v0, 0x0

    sput-object v0, Lapp/youssef/adhkar/AdhanService;->player:Landroid/media/MediaPlayer;
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 36
    :catch_0
    :cond_0
    :try_start_1
    new-instance v0, Landroid/content/Intent;

    const-class v1, Lapp/youssef/adhkar/AdhanService;

    invoke-direct {v0, p0, v1}, Landroid/content/Intent;-><init>(Landroid/content/Context;Ljava/lang/Class;)V

    invoke-virtual {p0, v0}, Landroid/content/Context;->stopService(Landroid/content/Intent;)Z
    :try_end_1
    .catch Ljava/lang/Exception; {:try_start_1 .. :try_end_1} :catch_1

    :catch_1
    return-void
.end method


# virtual methods
.method public onBind(Landroid/content/Intent;)Landroid/os/IBinder;
    .locals 0

    const/4 p1, 0x0

    return-object p1
.end method

.method public onDestroy()V
    .locals 1

    .line 154
    :try_start_0
    sget-object v0, Lapp/youssef/adhkar/AdhanService;->player:Landroid/media/MediaPlayer;

    if-eqz v0, :cond_0

    invoke-virtual {v0}, Landroid/media/MediaPlayer;->release()V

    const/4 v0, 0x0

    sput-object v0, Lapp/youssef/adhkar/AdhanService;->player:Landroid/media/MediaPlayer;
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    :catch_0
    :cond_0
    const/4 v0, 0x1

    .line 155
    :try_start_1
    invoke-virtual {p0, v0}, Lapp/youssef/adhkar/AdhanService;->stopForeground(Z)V
    :try_end_1
    .catch Ljava/lang/Exception; {:try_start_1 .. :try_end_1} :catch_1

    .line 156
    :catch_1
    invoke-super {p0}, Landroid/app/Service;->onDestroy()V

    return-void
.end method

.method public onStartCommand(Landroid/content/Intent;II)I
    .locals 9

    const-string p2, "pi"

    const/4 p3, 0x2

    if-eqz p1, :cond_0

    .line 48
    invoke-virtual {p1, p2, p3}, Landroid/content/Intent;->getIntExtra(Ljava/lang/String;I)I

    move-result v0

    goto :goto_0

    :cond_0
    move v0, p3

    :goto_0
    const-string v1, "pn"

    if-eqz p1, :cond_1

    .line 49
    invoke-virtual {p1, v1}, Landroid/content/Intent;->getStringExtra(Ljava/lang/String;)Ljava/lang/String;

    move-result-object v2

    goto :goto_1

    :cond_1
    const/4 v2, 0x0

    :goto_1
    const-string v3, "ts"

    const-wide/16 v4, 0x0

    if-eqz p1, :cond_2

    .line 50
    invoke-virtual {p1, v3, v4, v5}, Landroid/content/Intent;->getLongExtra(Ljava/lang/String;J)J

    move-result-wide v4

    .line 52
    :cond_2
    invoke-direct {p0, v0, v2, v4, v5}, Lapp/youssef/adhkar/AdhanService;->buildNotification(ILjava/lang/String;J)Landroid/app/Notification;

    move-result-object p1

    const/16 v6, 0x38e

    .line 54
    :try_start_0
    sget v7, Landroid/os/Build$VERSION;->SDK_INT:I

    const/16 v8, 0x1d

    if-lt v7, v8, :cond_3

    invoke-virtual {p0, v6, p1, p3}, Lapp/youssef/adhkar/AdhanService;->startForeground(ILandroid/app/Notification;I)V

    goto :goto_2

    .line 55
    :cond_3
    invoke-virtual {p0, v6, p1}, Lapp/youssef/adhkar/AdhanService;->startForeground(ILandroid/app/Notification;)V
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    goto :goto_2

    .line 57
    :catch_0
    :try_start_1
    invoke-virtual {p0, v6, p1}, Lapp/youssef/adhkar/AdhanService;->startForeground(ILandroid/app/Notification;)V
    :try_end_1
    .catch Ljava/lang/Exception; {:try_start_1 .. :try_end_1} :catch_1

    .line 62
    :catch_1
    :goto_2
    :try_start_2
    new-instance p1, Landroid/content/Intent;

    const-class v6, Lapp/youssef/adhkar/AdhanActivity;

    invoke-direct {p1, p0, v6}, Landroid/content/Intent;-><init>(Landroid/content/Context;Ljava/lang/Class;)V

    const/high16 v6, 0x14000000

    .line 63
    invoke-virtual {p1, v6}, Landroid/content/Intent;->setFlags(I)Landroid/content/Intent;

    .line 64
    invoke-virtual {p1, p2, v0}, Landroid/content/Intent;->putExtra(Ljava/lang/String;I)Landroid/content/Intent;

    .line 65
    invoke-virtual {p1, v1, v2}, Landroid/content/Intent;->putExtra(Ljava/lang/String;Ljava/lang/String;)Landroid/content/Intent;

    .line 66
    invoke-virtual {p1, v3, v4, v5}, Landroid/content/Intent;->putExtra(Ljava/lang/String;J)Landroid/content/Intent;

    .line 67
    invoke-virtual {p0, p1}, Lapp/youssef/adhkar/AdhanService;->startActivity(Landroid/content/Intent;)V
    :try_end_2
    .catch Ljava/lang/Exception; {:try_start_2 .. :try_end_2} :catch_2

    .line 70
    :catch_2
    invoke-direct {p0}, Lapp/youssef/adhkar/AdhanService;->startAudio()V

    return p3
.end method
