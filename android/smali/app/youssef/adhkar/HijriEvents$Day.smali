.class public final Lapp/youssef/adhkar/HijriEvents$Day;
.super Ljava/lang/Object;
.source "HijriEvents.java"


# annotations
.annotation system Ldalvik/annotation/EnclosingClass;
    value = Lapp/youssef/adhkar/HijriEvents;
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x19
    name = "Day"
.end annotation


# instance fields
.field public final d:I

.field public final m:I

.field public final y:I


# direct methods
.method constructor <init>(III)V
    .locals 0

    .line 15
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    iput p1, p0, Lapp/youssef/adhkar/HijriEvents$Day;->y:I

    iput p2, p0, Lapp/youssef/adhkar/HijriEvents$Day;->m:I

    iput p3, p0, Lapp/youssef/adhkar/HijriEvents$Day;->d:I

    return-void
.end method
