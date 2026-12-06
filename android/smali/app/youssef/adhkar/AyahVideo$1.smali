.class Lapp/youssef/adhkar/AyahVideo$1;
.super Ljava/lang/Object;
.source "AyahVideo.java"

# interfaces
.implements Ljava/lang/Runnable;


# annotations
.annotation system Ldalvik/annotation/EnclosingMethod;
    value = Lapp/youssef/adhkar/AyahVideo;->start(Landroid/app/Activity;Ljava/lang/String;Ljava/lang/String;III)V
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x0
    name = null
.end annotation


# instance fields
.field final synthetic val$act:Landroid/app/Activity;

.field final synthetic val$json:Ljava/lang/String;

.field final synthetic val$minMs:I

.field final synthetic val$name:Ljava/lang/String;

.field final synthetic val$outH:I

.field final synthetic val$outW:I


# direct methods
.method constructor <init>(Landroid/app/Activity;Ljava/lang/String;Ljava/lang/String;III)V
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()V"
        }
    .end annotation

    .line 60
    iput-object p1, p0, Lapp/youssef/adhkar/AyahVideo$1;->val$act:Landroid/app/Activity;

    iput-object p2, p0, Lapp/youssef/adhkar/AyahVideo$1;->val$json:Ljava/lang/String;

    iput-object p3, p0, Lapp/youssef/adhkar/AyahVideo$1;->val$name:Ljava/lang/String;

    iput p4, p0, Lapp/youssef/adhkar/AyahVideo$1;->val$outW:I

    iput p5, p0, Lapp/youssef/adhkar/AyahVideo$1;->val$outH:I

    iput p6, p0, Lapp/youssef/adhkar/AyahVideo$1;->val$minMs:I

    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    return-void
.end method


# virtual methods
.method public run()V
    .locals 6

    .line 62
    :try_start_0
    iget-object v0, p0, Lapp/youssef/adhkar/AyahVideo$1;->val$act:Landroid/app/Activity;

    iget-object v1, p0, Lapp/youssef/adhkar/AyahVideo$1;->val$json:Ljava/lang/String;

    iget-object v2, p0, Lapp/youssef/adhkar/AyahVideo$1;->val$name:Ljava/lang/String;

    iget v3, p0, Lapp/youssef/adhkar/AyahVideo$1;->val$outW:I

    iget v4, p0, Lapp/youssef/adhkar/AyahVideo$1;->val$outH:I

    iget v5, p0, Lapp/youssef/adhkar/AyahVideo$1;->val$minMs:I

    invoke-static/range {v0 .. v5}, Lapp/youssef/adhkar/AyahVideo;->-$$Nest$smrun0(Landroid/app/Activity;Ljava/lang/String;Ljava/lang/String;III)V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    goto :goto_0

    :catchall_0
    move-exception v0

    .line 63
    iget-object v1, p0, Lapp/youssef/adhkar/AyahVideo$1;->val$act:Landroid/app/Activity;

    invoke-static {v0}, Lapp/youssef/adhkar/AyahVideo;->-$$Nest$smmsg(Ljava/lang/Throwable;)Ljava/lang/String;

    move-result-object v0

    invoke-static {v1, v0}, Lapp/youssef/adhkar/AyahVideo;->-$$Nest$smfail(Landroid/app/Activity;Ljava/lang/String;)V

    :goto_0
    return-void
.end method
