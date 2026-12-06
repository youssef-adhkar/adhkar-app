.class public Lapp/youssef/adhkar/TilawaService;
.super Landroid/app/Service;
.source "TilawaService.java"


# static fields
.field public static final A_NEXT:Ljava/lang/String; = "app.youssef.adhkar.TILAWA_NEXT"

.field public static final A_PREV:Ljava/lang/String; = "app.youssef.adhkar.TILAWA_PREV"

.field public static final A_STOP:Ljava/lang/String; = "app.youssef.adhkar.TILAWA_STOP"

.field public static final A_TOGGLE:Ljava/lang/String; = "app.youssef.adhkar.TILAWA_TOGGLE"

.field public static final CH:Ljava/lang/String; = "tilawa_fg"

.field private static final FG_ID:I = 0x3a2

.field private static label:Ljava/lang/String; = ""

.field private static playing:Z

.field private static session:Landroid/media/session/MediaSession;


# direct methods
.method static bridge synthetic -$$Nest$msend(Lapp/youssef/adhkar/TilawaService;Ljava/lang/String;)V
    .locals 0

    invoke-direct {p0, p1}, Lapp/youssef/adhkar/TilawaService;->send(Ljava/lang/String;)V

    return-void
.end method

.method static constructor <clinit>()V
    .locals 0

    return-void
.end method

.method public constructor <init>()V
    .locals 0

    .line 24
    invoke-direct {p0}, Landroid/app/Service;-><init>()V

    return-void
.end method

.method private static act(Landroid/content/Context;Ljava/lang/String;I)Landroid/app/PendingIntent;
    .locals 2

    .line 149
    new-instance v0, Landroid/content/Intent;

    const-class v1, Lapp/youssef/adhkar/TilawaService;

    invoke-direct {v0, p0, v1}, Landroid/content/Intent;-><init>(Landroid/content/Context;Ljava/lang/Class;)V

    .line 150
    invoke-virtual {v0, p1}, Landroid/content/Intent;->setAction(Ljava/lang/String;)Landroid/content/Intent;

    const/high16 p1, 0xc000000

    .line 153
    invoke-static {p0, p2, v0, p1}, Landroid/app/PendingIntent;->getService(Landroid/content/Context;ILandroid/content/Intent;I)Landroid/app/PendingIntent;

    move-result-object p0

    return-object p0
.end method

.method public static begin(Landroid/content/Context;Ljava/lang/String;)V
    .locals 2

    if-nez p1, :cond_0

    :try_start_0
    const-string p1, ""

    .line 40
    :cond_0
    sput-object p1, Lapp/youssef/adhkar/TilawaService;->label:Ljava/lang/String;

    const/4 p1, 0x1

    .line 41
    sput-boolean p1, Lapp/youssef/adhkar/TilawaService;->playing:Z

    .line 42
    new-instance p1, Landroid/content/Intent;

    const-class v0, Lapp/youssef/adhkar/TilawaService;

    invoke-direct {p1, p0, v0}, Landroid/content/Intent;-><init>(Landroid/content/Context;Ljava/lang/Class;)V

    const-string v0, "begin"

    .line 43
    invoke-virtual {p1, v0}, Landroid/content/Intent;->setAction(Ljava/lang/String;)Landroid/content/Intent;

    const-string v0, "label"

    .line 44
    sget-object v1, Lapp/youssef/adhkar/TilawaService;->label:Ljava/lang/String;

    invoke-virtual {p1, v0, v1}, Landroid/content/Intent;->putExtra(Ljava/lang/String;Ljava/lang/String;)Landroid/content/Intent;

    .line 45
    sget v0, Landroid/os/Build$VERSION;->SDK_INT:I

    const/16 v1, 0x1a

    if-lt v0, v1, :cond_1

    invoke-virtual {p0, p1}, Landroid/content/Context;->startForegroundService(Landroid/content/Intent;)Landroid/content/ComponentName;

    goto :goto_0

    .line 46
    :cond_1
    invoke-virtual {p0, p1}, Landroid/content/Context;->startService(Landroid/content/Intent;)Landroid/content/ComponentName;
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    :catch_0
    :goto_0
    return-void
.end method

.method public static end(Landroid/content/Context;)V
    .locals 2

    const/4 v0, 0x0

    .line 67
    :try_start_0
    sput-boolean v0, Lapp/youssef/adhkar/TilawaService;->playing:Z

    .line 68
    sget-object v1, Lapp/youssef/adhkar/TilawaService;->session:Landroid/media/session/MediaSession;

    if-eqz v1, :cond_0

    invoke-virtual {v1, v0}, Landroid/media/session/MediaSession;->setActive(Z)V

    sget-object v0, Lapp/youssef/adhkar/TilawaService;->session:Landroid/media/session/MediaSession;

    invoke-virtual {v0}, Landroid/media/session/MediaSession;->release()V

    const/4 v0, 0x0

    sput-object v0, Lapp/youssef/adhkar/TilawaService;->session:Landroid/media/session/MediaSession;
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    :catch_0
    :cond_0
    if-eqz p0, :cond_1

    .line 70
    :try_start_1
    new-instance v0, Landroid/content/Intent;

    const-class v1, Lapp/youssef/adhkar/TilawaService;

    invoke-direct {v0, p0, v1}, Landroid/content/Intent;-><init>(Landroid/content/Context;Ljava/lang/Class;)V

    invoke-virtual {p0, v0}, Landroid/content/Context;->stopService(Landroid/content/Intent;)Z
    :try_end_1
    .catch Ljava/lang/Exception; {:try_start_1 .. :try_end_1} :catch_1

    :catch_1
    :cond_1
    return-void
.end method

.method private static iconOf(Landroid/content/Context;I)Landroid/graphics/drawable/Icon;
    .locals 0

    .line 202
    :try_start_0
    invoke-static {p0, p1}, Landroid/graphics/drawable/Icon;->createWithResource(Landroid/content/Context;I)Landroid/graphics/drawable/Icon;

    move-result-object p0
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    return-object p0

    :catch_0
    const/4 p0, 0x0

    return-object p0
.end method

.method private static meta(Ljava/lang/String;)Landroid/media/MediaMetadata;
    .locals 2

    .line 132
    new-instance v0, Landroid/media/MediaMetadata$Builder;

    invoke-direct {v0}, Landroid/media/MediaMetadata$Builder;-><init>()V

    if-eqz p0, :cond_0

    .line 133
    invoke-virtual {p0}, Ljava/lang/String;->isEmpty()Z

    move-result v1

    if-eqz v1, :cond_1

    :cond_0
    const-string p0, "\u062a\u0644\u0627\u0648\u0629"

    :cond_1
    const-string v1, "android.media.metadata.TITLE"

    invoke-virtual {v0, v1, p0}, Landroid/media/MediaMetadata$Builder;->putString(Ljava/lang/String;Ljava/lang/String;)Landroid/media/MediaMetadata$Builder;

    const-string p0, "android.media.metadata.ARTIST"

    const-string v1, "Sakinah"

    .line 134
    invoke-virtual {v0, p0, v1}, Landroid/media/MediaMetadata$Builder;->putString(Ljava/lang/String;Ljava/lang/String;)Landroid/media/MediaMetadata$Builder;

    const-string p0, "android.media.metadata.ALBUM"

    const-string v1, "\u0627\u0644\u0642\u0631\u0622\u0646 \u0627\u0644\u0643\u0631\u064a\u0645"

    .line 135
    invoke-virtual {v0, p0, v1}, Landroid/media/MediaMetadata$Builder;->putString(Ljava/lang/String;Ljava/lang/String;)Landroid/media/MediaMetadata$Builder;

    .line 136
    invoke-virtual {v0}, Landroid/media/MediaMetadata$Builder;->build()Landroid/media/MediaMetadata;

    move-result-object p0

    return-object p0
.end method

.method private static notif(Landroid/content/Context;)Landroid/app/Notification;
    .locals 9

    const-string v0, "tilawa_fg"

    const/4 v1, 0x2

    const/16 v2, 0x1a

    const/4 v3, 0x0

    :try_start_0
    const-string v4, "notification"

    .line 158
    invoke-virtual {p0, v4}, Landroid/content/Context;->getSystemService(Ljava/lang/String;)Ljava/lang/Object;

    move-result-object v4

    check-cast v4, Landroid/app/NotificationManager;

    if-eqz v4, :cond_0

    .line 159
    sget v5, Landroid/os/Build$VERSION;->SDK_INT:I

    if-lt v5, v2, :cond_0

    invoke-virtual {v4, v0}, Landroid/app/NotificationManager;->getNotificationChannel(Ljava/lang/String;)Landroid/app/NotificationChannel;

    move-result-object v5

    if-nez v5, :cond_0

    .line 160
    new-instance v5, Landroid/app/NotificationChannel;

    const-string v6, "\u062a\u0634\u063a\u064a\u0644 \u0627\u0644\u062a\u0644\u0627\u0648\u0629"

    invoke-direct {v5, v0, v6, v1}, Landroid/app/NotificationChannel;-><init>(Ljava/lang/String;Ljava/lang/CharSequence;I)V

    .line 161
    invoke-virtual {v5, v3}, Landroid/app/NotificationChannel;->setShowBadge(Z)V

    const/4 v6, 0x0

    .line 162
    invoke-virtual {v5, v6, v6}, Landroid/app/NotificationChannel;->setSound(Landroid/net/Uri;Landroid/media/AudioAttributes;)V

    .line 163
    invoke-virtual {v4, v5}, Landroid/app/NotificationManager;->createNotificationChannel(Landroid/app/NotificationChannel;)V
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 167
    :catch_0
    :cond_0
    new-instance v4, Landroid/content/Intent;

    const-class v5, Lapp/youssef/adhkar/MainActivity;

    invoke-direct {v4, p0, v5}, Landroid/content/Intent;-><init>(Landroid/content/Context;Ljava/lang/Class;)V

    const/high16 v5, 0x20000000

    .line 168
    invoke-virtual {v4, v5}, Landroid/content/Intent;->setFlags(I)Landroid/content/Intent;

    const/16 v5, 0xb

    const/high16 v6, 0xc000000

    .line 171
    invoke-static {p0, v5, v4, v6}, Landroid/app/PendingIntent;->getActivity(Landroid/content/Context;ILandroid/content/Intent;I)Landroid/app/PendingIntent;

    move-result-object v4

    .line 174
    sget v5, Landroid/os/Build$VERSION;->SDK_INT:I

    if-lt v5, v2, :cond_1

    new-instance v2, Landroid/app/Notification$Builder;

    invoke-direct {v2, p0, v0}, Landroid/app/Notification$Builder;-><init>(Landroid/content/Context;Ljava/lang/String;)V

    goto :goto_0

    .line 175
    :cond_1
    new-instance v2, Landroid/app/Notification$Builder;

    invoke-direct {v2, p0}, Landroid/app/Notification$Builder;-><init>(Landroid/content/Context;)V

    :goto_0
    const v0, 0x7f020004

    .line 177
    invoke-virtual {v2, v0}, Landroid/app/Notification$Builder;->setSmallIcon(I)Landroid/app/Notification$Builder;

    move-result-object v0

    .line 178
    sget-object v5, Lapp/youssef/adhkar/TilawaService;->label:Ljava/lang/String;

    if-eqz v5, :cond_3

    invoke-virtual {v5}, Ljava/lang/String;->isEmpty()Z

    move-result v5

    if-eqz v5, :cond_2

    goto :goto_1

    :cond_2
    sget-object v5, Lapp/youssef/adhkar/TilawaService;->label:Ljava/lang/String;

    goto :goto_2

    :cond_3
    :goto_1
    const-string v5, "\u062a\u0644\u0627\u0648\u0629"

    :goto_2
    invoke-virtual {v0, v5}, Landroid/app/Notification$Builder;->setContentTitle(Ljava/lang/CharSequence;)Landroid/app/Notification$Builder;

    move-result-object v0

    const-string v5, "Sakinah"

    .line 179
    invoke-virtual {v0, v5}, Landroid/app/Notification$Builder;->setContentText(Ljava/lang/CharSequence;)Landroid/app/Notification$Builder;

    move-result-object v0

    .line 180
    invoke-virtual {v0, v4}, Landroid/app/Notification$Builder;->setContentIntent(Landroid/app/PendingIntent;)Landroid/app/Notification$Builder;

    move-result-object v0

    const-string v4, "app.youssef.adhkar.TILAWA_STOP"

    const/16 v5, 0x18

    .line 181
    invoke-static {p0, v4, v5}, Lapp/youssef/adhkar/TilawaService;->act(Landroid/content/Context;Ljava/lang/String;I)Landroid/app/PendingIntent;

    move-result-object v4

    invoke-virtual {v0, v4}, Landroid/app/Notification$Builder;->setDeleteIntent(Landroid/app/PendingIntent;)Landroid/app/Notification$Builder;

    move-result-object v0

    const/4 v4, 0x1

    .line 182
    invoke-virtual {v0, v4}, Landroid/app/Notification$Builder;->setOngoing(Z)Landroid/app/Notification$Builder;

    move-result-object v0

    .line 183
    invoke-virtual {v0, v4}, Landroid/app/Notification$Builder;->setOnlyAlertOnce(Z)Landroid/app/Notification$Builder;

    move-result-object v0

    .line 184
    invoke-virtual {v0, v3}, Landroid/app/Notification$Builder;->setShowWhen(Z)Landroid/app/Notification$Builder;

    .line 187
    new-instance v0, Landroid/app/Notification$Action$Builder;

    const v5, 0x7f020003

    invoke-static {p0, v5}, Lapp/youssef/adhkar/TilawaService;->iconOf(Landroid/content/Context;I)Landroid/graphics/drawable/Icon;

    move-result-object v5

    const-string v6, "app.youssef.adhkar.TILAWA_PREV"

    const/16 v7, 0x15

    invoke-static {p0, v6, v7}, Lapp/youssef/adhkar/TilawaService;->act(Landroid/content/Context;Ljava/lang/String;I)Landroid/app/PendingIntent;

    move-result-object v6

    const-string v7, "\u0627\u0644\u0633\u0627\u0628\u0642"

    invoke-direct {v0, v5, v7, v6}, Landroid/app/Notification$Action$Builder;-><init>(Landroid/graphics/drawable/Icon;Ljava/lang/CharSequence;Landroid/app/PendingIntent;)V

    invoke-virtual {v0}, Landroid/app/Notification$Action$Builder;->build()Landroid/app/Notification$Action;

    move-result-object v0

    invoke-virtual {v2, v0}, Landroid/app/Notification$Builder;->addAction(Landroid/app/Notification$Action;)Landroid/app/Notification$Builder;

    .line 188
    new-instance v0, Landroid/app/Notification$Action$Builder;

    sget-boolean v5, Lapp/youssef/adhkar/TilawaService;->playing:Z

    if-eqz v5, :cond_4

    const v5, 0x7f020001

    goto :goto_3

    :cond_4
    const v5, 0x7f020002

    :goto_3
    invoke-static {p0, v5}, Lapp/youssef/adhkar/TilawaService;->iconOf(Landroid/content/Context;I)Landroid/graphics/drawable/Icon;

    move-result-object v5

    sget-boolean v6, Lapp/youssef/adhkar/TilawaService;->playing:Z

    if-eqz v6, :cond_5

    const-string v6, "\u0625\u064a\u0642\u0627\u0641 \u0645\u0624\u0642\u062a"

    goto :goto_4

    :cond_5
    const-string v6, "\u062a\u0634\u063a\u064a\u0644"

    :goto_4
    const-string v7, "app.youssef.adhkar.TILAWA_TOGGLE"

    const/16 v8, 0x16

    invoke-static {p0, v7, v8}, Lapp/youssef/adhkar/TilawaService;->act(Landroid/content/Context;Ljava/lang/String;I)Landroid/app/PendingIntent;

    move-result-object v7

    invoke-direct {v0, v5, v6, v7}, Landroid/app/Notification$Action$Builder;-><init>(Landroid/graphics/drawable/Icon;Ljava/lang/CharSequence;Landroid/app/PendingIntent;)V

    invoke-virtual {v0}, Landroid/app/Notification$Action$Builder;->build()Landroid/app/Notification$Action;

    move-result-object v0

    invoke-virtual {v2, v0}, Landroid/app/Notification$Builder;->addAction(Landroid/app/Notification$Action;)Landroid/app/Notification$Builder;

    .line 189
    new-instance v0, Landroid/app/Notification$Action$Builder;

    const/high16 v5, 0x7f020000

    invoke-static {p0, v5}, Lapp/youssef/adhkar/TilawaService;->iconOf(Landroid/content/Context;I)Landroid/graphics/drawable/Icon;

    move-result-object v5

    const-string v6, "app.youssef.adhkar.TILAWA_NEXT"

    const/16 v7, 0x17

    invoke-static {p0, v6, v7}, Lapp/youssef/adhkar/TilawaService;->act(Landroid/content/Context;Ljava/lang/String;I)Landroid/app/PendingIntent;

    move-result-object p0

    const-string v6, "\u0627\u0644\u062a\u0627\u0644\u064a"

    invoke-direct {v0, v5, v6, p0}, Landroid/app/Notification$Action$Builder;-><init>(Landroid/graphics/drawable/Icon;Ljava/lang/CharSequence;Landroid/app/PendingIntent;)V

    invoke-virtual {v0}, Landroid/app/Notification$Action$Builder;->build()Landroid/app/Notification$Action;

    move-result-object p0

    invoke-virtual {v2, p0}, Landroid/app/Notification$Builder;->addAction(Landroid/app/Notification$Action;)Landroid/app/Notification$Builder;

    .line 192
    new-instance p0, Landroid/app/Notification$MediaStyle;

    invoke-direct {p0}, Landroid/app/Notification$MediaStyle;-><init>()V

    .line 193
    sget-object v0, Lapp/youssef/adhkar/TilawaService;->session:Landroid/media/session/MediaSession;

    if-eqz v0, :cond_6

    invoke-virtual {v0}, Landroid/media/session/MediaSession;->getSessionToken()Landroid/media/session/MediaSession$Token;

    move-result-object v0

    invoke-virtual {p0, v0}, Landroid/app/Notification$MediaStyle;->setMediaSession(Landroid/media/session/MediaSession$Token;)Landroid/app/Notification$MediaStyle;

    .line 194
    :cond_6
    filled-new-array {v3, v4, v1}, [I

    move-result-object v0

    invoke-virtual {p0, v0}, Landroid/app/Notification$MediaStyle;->setShowActionsInCompactView([I)Landroid/app/Notification$MediaStyle;

    .line 195
    invoke-virtual {v2, p0}, Landroid/app/Notification$Builder;->setStyle(Landroid/app/Notification$Style;)Landroid/app/Notification$Builder;

    .line 197
    invoke-virtual {v2}, Landroid/app/Notification$Builder;->build()Landroid/app/Notification;

    move-result-object p0

    return-object p0
.end method

.method private send(Ljava/lang/String;)V
    .locals 2

    .line 127
    new-instance v0, Ljava/lang/StringBuilder;

    const-string v1, "window.App&&App.audioRemote&&App.audioRemote(\'"

    invoke-direct {v0, v1}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    invoke-virtual {v0, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    const-string v1, "\')"

    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    move-result-object v0

    invoke-static {v0}, Lapp/youssef/adhkar/MainActivity;->js(Ljava/lang/String;)V

    const-string v0, "stop"

    .line 128
    invoke-virtual {v0, p1}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    move-result p1

    if-eqz p1, :cond_0

    const/4 p1, 0x1

    :try_start_0
    invoke-virtual {p0, p1}, Lapp/youssef/adhkar/TilawaService;->stopForeground(Z)V
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    :catch_0
    :try_start_1
    invoke-virtual {p0}, Lapp/youssef/adhkar/TilawaService;->stopSelf()V
    :try_end_1
    .catch Ljava/lang/Exception; {:try_start_1 .. :try_end_1} :catch_1

    :catch_1
    :cond_0
    return-void
.end method

.method private static state(Z)Landroid/media/session/PlaybackState;
    .locals 4

    .line 140
    new-instance v0, Landroid/media/session/PlaybackState$Builder;

    invoke-direct {v0}, Landroid/media/session/PlaybackState$Builder;-><init>()V

    const-wide/16 v1, 0x237

    .line 141
    invoke-virtual {v0, v1, v2}, Landroid/media/session/PlaybackState$Builder;->setActions(J)Landroid/media/session/PlaybackState$Builder;

    if-eqz p0, :cond_0

    const/4 p0, 0x3

    goto :goto_0

    :cond_0
    const/4 p0, 0x2

    :goto_0
    const-wide/16 v1, -0x1

    const/high16 v3, 0x3f800000    # 1.0f

    .line 144
    invoke-virtual {v0, p0, v1, v2, v3}, Landroid/media/session/PlaybackState$Builder;->setState(IJF)Landroid/media/session/PlaybackState$Builder;

    .line 145
    invoke-virtual {v0}, Landroid/media/session/PlaybackState$Builder;->build()Landroid/media/session/PlaybackState;

    move-result-object p0

    return-object p0
.end method

.method public static update(Landroid/content/Context;Ljava/lang/String;Z)V
    .locals 1

    if-eqz p1, :cond_0

    .line 52
    :try_start_0
    sput-object p1, Lapp/youssef/adhkar/TilawaService;->label:Ljava/lang/String;

    .line 53
    :cond_0
    sput-boolean p2, Lapp/youssef/adhkar/TilawaService;->playing:Z

    .line 54
    sget-object p1, Lapp/youssef/adhkar/TilawaService;->session:Landroid/media/session/MediaSession;

    if-eqz p1, :cond_1

    .line 55
    sget-object v0, Lapp/youssef/adhkar/TilawaService;->label:Ljava/lang/String;

    invoke-static {v0}, Lapp/youssef/adhkar/TilawaService;->meta(Ljava/lang/String;)Landroid/media/MediaMetadata;

    move-result-object v0

    invoke-virtual {p1, v0}, Landroid/media/session/MediaSession;->setMetadata(Landroid/media/MediaMetadata;)V

    .line 56
    sget-object p1, Lapp/youssef/adhkar/TilawaService;->session:Landroid/media/session/MediaSession;

    invoke-static {p2}, Lapp/youssef/adhkar/TilawaService;->state(Z)Landroid/media/session/PlaybackState;

    move-result-object v0

    invoke-virtual {p1, v0}, Landroid/media/session/MediaSession;->setPlaybackState(Landroid/media/session/PlaybackState;)V

    :cond_1
    if-eqz p0, :cond_2

    if-eqz p2, :cond_2

    const-string p1, "notification"

    .line 59
    invoke-virtual {p0, p1}, Landroid/content/Context;->getSystemService(Ljava/lang/String;)Ljava/lang/Object;

    move-result-object p1

    check-cast p1, Landroid/app/NotificationManager;

    if-eqz p1, :cond_2

    .line 60
    invoke-static {p0}, Lapp/youssef/adhkar/TilawaService;->notif(Landroid/content/Context;)Landroid/app/Notification;

    move-result-object p0

    const/16 p2, 0x3a2

    invoke-virtual {p1, p2, p0}, Landroid/app/NotificationManager;->notify(ILandroid/app/Notification;)V
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    :catch_0
    :cond_2
    return-void
.end method


# virtual methods
.method public onBind(Landroid/content/Intent;)Landroid/os/IBinder;
    .locals 0

    const/4 p1, 0x0

    return-object p1
.end method

.method public onDestroy()V
    .locals 2

    .line 77
    :try_start_0
    sget-object v0, Lapp/youssef/adhkar/TilawaService;->session:Landroid/media/session/MediaSession;

    if-eqz v0, :cond_0

    const/4 v1, 0x0

    invoke-virtual {v0, v1}, Landroid/media/session/MediaSession;->setActive(Z)V

    sget-object v0, Lapp/youssef/adhkar/TilawaService;->session:Landroid/media/session/MediaSession;

    invoke-virtual {v0}, Landroid/media/session/MediaSession;->release()V

    const/4 v0, 0x0

    sput-object v0, Lapp/youssef/adhkar/TilawaService;->session:Landroid/media/session/MediaSession;
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 78
    :catch_0
    :cond_0
    invoke-super {p0}, Landroid/app/Service;->onDestroy()V

    return-void
.end method

.method public onStartCommand(Landroid/content/Intent;II)I
    .locals 1

    if-eqz p1, :cond_0

    .line 91
    invoke-virtual {p1}, Landroid/content/Intent;->getAction()Ljava/lang/String;

    move-result-object p2

    goto :goto_0

    :cond_0
    const/4 p2, 0x0

    :goto_0
    const-string p3, "app.youssef.adhkar.TILAWA_TOGGLE"

    .line 93
    invoke-virtual {p3, p2}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    move-result p3

    if-eqz p3, :cond_1

    const-string p2, "toggle"

    invoke-direct {p0, p2}, Lapp/youssef/adhkar/TilawaService;->send(Ljava/lang/String;)V

    goto :goto_1

    :cond_1
    const-string p3, "app.youssef.adhkar.TILAWA_NEXT"

    .line 94
    invoke-virtual {p3, p2}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    move-result p3

    if-eqz p3, :cond_2

    const-string p2, "next"

    invoke-direct {p0, p2}, Lapp/youssef/adhkar/TilawaService;->send(Ljava/lang/String;)V

    goto :goto_1

    :cond_2
    const-string p3, "app.youssef.adhkar.TILAWA_PREV"

    .line 95
    invoke-virtual {p3, p2}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    move-result p3

    if-eqz p3, :cond_3

    const-string p2, "prev"

    invoke-direct {p0, p2}, Lapp/youssef/adhkar/TilawaService;->send(Ljava/lang/String;)V

    goto :goto_1

    :cond_3
    const-string p3, "app.youssef.adhkar.TILAWA_STOP"

    .line 96
    invoke-virtual {p3, p2}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    move-result p2

    if-eqz p2, :cond_4

    const-string p2, "stop"

    invoke-direct {p0, p2}, Lapp/youssef/adhkar/TilawaService;->send(Ljava/lang/String;)V

    :cond_4
    :goto_1
    if-eqz p1, :cond_5

    const-string p2, "label"

    .line 98
    invoke-virtual {p1, p2}, Landroid/content/Intent;->getStringExtra(Ljava/lang/String;)Ljava/lang/String;

    move-result-object p3

    if-eqz p3, :cond_5

    invoke-virtual {p1, p2}, Landroid/content/Intent;->getStringExtra(Ljava/lang/String;)Ljava/lang/String;

    move-result-object p1

    sput-object p1, Lapp/youssef/adhkar/TilawaService;->label:Ljava/lang/String;

    .line 101
    :cond_5
    :try_start_0
    invoke-static {p0}, Lapp/youssef/adhkar/TilawaService;->notif(Landroid/content/Context;)Landroid/app/Notification;

    move-result-object p1

    .line 102
    sget p2, Landroid/os/Build$VERSION;->SDK_INT:I

    const/16 p3, 0x1d

    const/16 v0, 0x3a2

    if-lt p2, p3, :cond_6

    const/4 p2, 0x2

    invoke-virtual {p0, v0, p1, p2}, Lapp/youssef/adhkar/TilawaService;->startForeground(ILandroid/app/Notification;I)V

    goto :goto_2

    .line 103
    :cond_6
    invoke-virtual {p0, v0, p1}, Lapp/youssef/adhkar/TilawaService;->startForeground(ILandroid/app/Notification;)V
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 106
    :catch_0
    :goto_2
    sget-object p1, Lapp/youssef/adhkar/TilawaService;->session:Landroid/media/session/MediaSession;

    const/4 p2, 0x1

    if-nez p1, :cond_7

    .line 108
    :try_start_1
    new-instance p1, Landroid/media/session/MediaSession;

    const-string p3, "adhkar-tilawa"

    invoke-direct {p1, p0, p3}, Landroid/media/session/MediaSession;-><init>(Landroid/content/Context;Ljava/lang/String;)V

    sput-object p1, Lapp/youssef/adhkar/TilawaService;->session:Landroid/media/session/MediaSession;

    .line 109
    new-instance p3, Lapp/youssef/adhkar/TilawaService$1;

    invoke-direct {p3, p0}, Lapp/youssef/adhkar/TilawaService$1;-><init>(Lapp/youssef/adhkar/TilawaService;)V

    invoke-virtual {p1, p3}, Landroid/media/session/MediaSession;->setCallback(Landroid/media/session/MediaSession$Callback;)V

    .line 116
    sget-object p1, Lapp/youssef/adhkar/TilawaService;->session:Landroid/media/session/MediaSession;

    invoke-virtual {p1, p2}, Landroid/media/session/MediaSession;->setActive(Z)V
    :try_end_1
    .catch Ljava/lang/Exception; {:try_start_1 .. :try_end_1} :catch_1

    .line 119
    :catch_1
    :cond_7
    sget-object p1, Lapp/youssef/adhkar/TilawaService;->session:Landroid/media/session/MediaSession;

    if-eqz p1, :cond_8

    .line 120
    :try_start_2
    sget-object p3, Lapp/youssef/adhkar/TilawaService;->label:Ljava/lang/String;

    invoke-static {p3}, Lapp/youssef/adhkar/TilawaService;->meta(Ljava/lang/String;)Landroid/media/MediaMetadata;

    move-result-object p3

    invoke-virtual {p1, p3}, Landroid/media/session/MediaSession;->setMetadata(Landroid/media/MediaMetadata;)V

    sget-object p1, Lapp/youssef/adhkar/TilawaService;->session:Landroid/media/session/MediaSession;

    sget-boolean p3, Lapp/youssef/adhkar/TilawaService;->playing:Z

    invoke-static {p3}, Lapp/youssef/adhkar/TilawaService;->state(Z)Landroid/media/session/PlaybackState;

    move-result-object p3

    invoke-virtual {p1, p3}, Landroid/media/session/MediaSession;->setPlaybackState(Landroid/media/session/PlaybackState;)V
    :try_end_2
    .catch Ljava/lang/Exception; {:try_start_2 .. :try_end_2} :catch_2

    :catch_2
    :cond_8
    return p2
.end method

.method public onTaskRemoved(Landroid/content/Intent;)V
    .locals 1

    :try_start_0
    const-string v0, "window.App&&App.audioRemote&&App.audioRemote(\'stop\')"

    .line 83
    invoke-static {v0}, Lapp/youssef/adhkar/MainActivity;->js(Ljava/lang/String;)V
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    :catch_0
    const/4 v0, 0x1

    .line 84
    :try_start_1
    invoke-virtual {p0, v0}, Lapp/youssef/adhkar/TilawaService;->stopForeground(Z)V
    :try_end_1
    .catch Ljava/lang/Exception; {:try_start_1 .. :try_end_1} :catch_1

    .line 85
    :catch_1
    invoke-virtual {p0}, Lapp/youssef/adhkar/TilawaService;->stopSelf()V

    .line 86
    invoke-super {p0, p1}, Landroid/app/Service;->onTaskRemoved(Landroid/content/Intent;)V

    return-void
.end method
