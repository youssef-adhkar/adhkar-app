.class Lapp/youssef/adhkar/AyahVideo$4;
.super Ljava/lang/Object;
.source "AyahVideo.java"

# interfaces
.implements Ljava/lang/Runnable;


# annotations
.annotation system Ldalvik/annotation/EnclosingMethod;
    value = Lapp/youssef/adhkar/AyahVideo;->progress(Landroid/app/Activity;D)V
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x0
    name = null
.end annotation


# instance fields
.field final synthetic val$code:Ljava/lang/String;


# direct methods
.method constructor <init>(Ljava/lang/String;)V
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()V"
        }
    .end annotation

    .line 259
    iput-object p1, p0, Lapp/youssef/adhkar/AyahVideo$4;->val$code:Ljava/lang/String;

    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    return-void
.end method


# virtual methods
.method public run()V
    .locals 1

    .line 259
    iget-object v0, p0, Lapp/youssef/adhkar/AyahVideo$4;->val$code:Ljava/lang/String;

    invoke-static {v0}, Lapp/youssef/adhkar/AyahVideo;->-$$Nest$smjs(Ljava/lang/String;)V

    return-void
.end method
