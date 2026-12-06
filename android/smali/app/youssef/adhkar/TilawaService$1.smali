.class Lapp/youssef/adhkar/TilawaService$1;
.super Landroid/media/session/MediaSession$Callback;
.source "TilawaService.java"


# annotations
.annotation system Ldalvik/annotation/EnclosingMethod;
    value = Lapp/youssef/adhkar/TilawaService;->onStartCommand(Landroid/content/Intent;II)I
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x0
    name = null
.end annotation


# instance fields
.field final synthetic this$0:Lapp/youssef/adhkar/TilawaService;


# direct methods
.method constructor <init>(Lapp/youssef/adhkar/TilawaService;)V
    .locals 0

    .line 109
    iput-object p1, p0, Lapp/youssef/adhkar/TilawaService$1;->this$0:Lapp/youssef/adhkar/TilawaService;

    invoke-direct {p0}, Landroid/media/session/MediaSession$Callback;-><init>()V

    return-void
.end method


# virtual methods
.method public onPause()V
    .locals 2

    .line 111
    iget-object v0, p0, Lapp/youssef/adhkar/TilawaService$1;->this$0:Lapp/youssef/adhkar/TilawaService;

    const-string v1, "toggle"

    invoke-static {v0, v1}, Lapp/youssef/adhkar/TilawaService;->-$$Nest$msend(Lapp/youssef/adhkar/TilawaService;Ljava/lang/String;)V

    return-void
.end method

.method public onPlay()V
    .locals 2

    .line 110
    iget-object v0, p0, Lapp/youssef/adhkar/TilawaService$1;->this$0:Lapp/youssef/adhkar/TilawaService;

    const-string v1, "toggle"

    invoke-static {v0, v1}, Lapp/youssef/adhkar/TilawaService;->-$$Nest$msend(Lapp/youssef/adhkar/TilawaService;Ljava/lang/String;)V

    return-void
.end method

.method public onSkipToNext()V
    .locals 2

    .line 112
    iget-object v0, p0, Lapp/youssef/adhkar/TilawaService$1;->this$0:Lapp/youssef/adhkar/TilawaService;

    const-string v1, "next"

    invoke-static {v0, v1}, Lapp/youssef/adhkar/TilawaService;->-$$Nest$msend(Lapp/youssef/adhkar/TilawaService;Ljava/lang/String;)V

    return-void
.end method

.method public onSkipToPrevious()V
    .locals 2

    .line 113
    iget-object v0, p0, Lapp/youssef/adhkar/TilawaService$1;->this$0:Lapp/youssef/adhkar/TilawaService;

    const-string v1, "prev"

    invoke-static {v0, v1}, Lapp/youssef/adhkar/TilawaService;->-$$Nest$msend(Lapp/youssef/adhkar/TilawaService;Ljava/lang/String;)V

    return-void
.end method

.method public onStop()V
    .locals 2

    .line 114
    iget-object v0, p0, Lapp/youssef/adhkar/TilawaService$1;->this$0:Lapp/youssef/adhkar/TilawaService;

    const-string v1, "stop"

    invoke-static {v0, v1}, Lapp/youssef/adhkar/TilawaService;->-$$Nest$msend(Lapp/youssef/adhkar/TilawaService;Ljava/lang/String;)V

    return-void
.end method
