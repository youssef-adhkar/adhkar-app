.class final Lapp/youssef/adhkar/AyahVideo$Plan;
.super Ljava/lang/Object;
.source "AyahVideo.java"


# annotations
.annotation system Ldalvik/annotation/EnclosingClass;
    value = Lapp/youssef/adhkar/AyahVideo;
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x1a
    name = "Plan"
.end annotation


# instance fields
.field dur:[J

.field est:[Z

.field files:Ljava/util/ArrayList;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/ArrayList<",
            "Ljava/io/File;",
            ">;"
        }
    .end annotation
.end field

.field label:[Ljava/lang/String;

.field n:I

.field pcm:[S

.field start:[J

.field text:[Ljava/lang/String;

.field total:J

.field url:[Ljava/lang/String;

.field wce:[[I

.field wcs:[[I

.field wt0:[[J

.field wt1:[[J


# direct methods
.method private constructor <init>()V
    .locals 1

    .line 78
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 83
    new-instance v0, Ljava/util/ArrayList;

    invoke-direct {v0}, Ljava/util/ArrayList;-><init>()V

    iput-object v0, p0, Lapp/youssef/adhkar/AyahVideo$Plan;->files:Ljava/util/ArrayList;

    return-void
.end method

.method synthetic constructor <init>(Lapp/youssef/adhkar/AyahVideo$Plan-IA;)V
    .locals 0

    invoke-direct {p0}, Lapp/youssef/adhkar/AyahVideo$Plan;-><init>()V

    return-void
.end method
