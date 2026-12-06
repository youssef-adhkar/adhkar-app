.class Lapp/youssef/adhkar/AdhanService$1;
.super Ljava/lang/Object;
.source "AdhanService.java"

# interfaces
.implements Landroid/media/MediaPlayer$OnCompletionListener;


# annotations
.annotation system Ldalvik/annotation/EnclosingMethod;
    value = Lapp/youssef/adhkar/AdhanService;->startAudio()V
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x0
    name = null
.end annotation


# instance fields
.field final synthetic this$0:Lapp/youssef/adhkar/AdhanService;


# direct methods
.method constructor <init>(Lapp/youssef/adhkar/AdhanService;)V
    .locals 0

    .line 141
    iput-object p1, p0, Lapp/youssef/adhkar/AdhanService$1;->this$0:Lapp/youssef/adhkar/AdhanService;

    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    return-void
.end method


# virtual methods
.method public onCompletion(Landroid/media/MediaPlayer;)V
    .locals 0

    .line 143
    :try_start_0
    invoke-virtual {p1}, Landroid/media/MediaPlayer;->release()V
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    :catch_0
    const/4 p1, 0x0

    .line 144
    invoke-static {p1}, Lapp/youssef/adhkar/AdhanService;->-$$Nest$sfputplayer(Landroid/media/MediaPlayer;)V

    .line 145
    iget-object p1, p0, Lapp/youssef/adhkar/AdhanService$1;->this$0:Lapp/youssef/adhkar/AdhanService;

    invoke-virtual {p1}, Lapp/youssef/adhkar/AdhanService;->stopSelf()V

    return-void
.end method
