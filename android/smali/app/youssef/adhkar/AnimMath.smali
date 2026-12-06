.class public final Lapp/youssef/adhkar/AnimMath;
.super Ljava/lang/Object;
.source "AnimMath.java"


# static fields
.field public static final FPS:I = 0x3c

.field public static final MAX_SECONDS:I = 0x96


# direct methods
.method private constructor <init>()V
    .locals 0

    .line 13
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    return-void
.end method

.method public static alpha(JJ)F
    .locals 6

    .line 72
    invoke-static {p2, p3}, Lapp/youssef/adhkar/AnimMath;->fadeIn(J)J

    move-result-wide v0

    invoke-static {p2, p3}, Lapp/youssef/adhkar/AnimMath;->fadeOut(J)J

    move-result-wide v2

    cmp-long v4, p0, v0

    const/high16 v5, 0x3f800000    # 1.0f

    if-gez v4, :cond_0

    long-to-float v4, p0

    long-to-float v0, v0

    div-float/2addr v4, v0

    .line 74
    invoke-static {v4}, Lapp/youssef/adhkar/AnimMath;->smooth(F)F

    move-result v0

    goto :goto_0

    :cond_0
    move v0, v5

    :goto_0
    sub-long/2addr p2, p0

    cmp-long p0, p2, v2

    if-gez p0, :cond_1

    long-to-float p0, p2

    long-to-float p1, v2

    div-float/2addr p0, p1

    .line 76
    invoke-static {p0}, Lapp/youssef/adhkar/AnimMath;->smooth(F)F

    move-result p0

    invoke-static {v0, p0}, Ljava/lang/Math;->min(FF)F

    move-result v0

    :cond_1
    const/4 p0, 0x0

    cmpg-float p1, v0, p0

    if-gez p1, :cond_2

    move v0, p0

    :cond_2
    cmpl-float p0, v0, v5

    if-lez p0, :cond_3

    goto :goto_1

    :cond_3
    move v5, v0

    :goto_1
    return v5
.end method

.method public static bgZoom(JJ)F
    .locals 2

    const-wide/16 v0, 0x0

    cmp-long v0, p2, v0

    const/high16 v1, 0x3f800000    # 1.0f

    if-gtz v0, :cond_0

    return v1

    :cond_0
    long-to-float p0, p0

    long-to-float p1, p2

    div-float/2addr p0, p1

    const/4 p1, 0x0

    cmpg-float p2, p0, p1

    if-gez p2, :cond_1

    move p0, p1

    :cond_1
    cmpl-float p1, p0, v1

    if-lez p1, :cond_2

    move p0, v1

    :cond_2
    const p1, 0x3d23d70a    # 0.04f

    mul-float/2addr p0, p1

    add-float/2addr p0, v1

    return p0
.end method

.method public static fadeIn(J)J
    .locals 6

    const-wide/16 v0, 0x4

    .line 49
    div-long v0, p0, v0

    const-wide/16 v2, 0x1c2

    cmp-long v4, v0, v2

    if-lez v4, :cond_0

    move-wide v0, v2

    :cond_0
    const-wide/16 v2, 0xc8

    cmp-long v4, v0, v2

    if-gez v4, :cond_1

    move-wide v0, v2

    :cond_1
    const-wide/16 v2, 0x2

    mul-long v4, v0, v2

    cmp-long v4, v4, p0

    if-lez v4, :cond_2

    .line 52
    div-long v0, p0, v2

    :cond_2
    const-wide/16 p0, 0x1

    .line 53
    invoke-static {p0, p1, v0, v1}, Ljava/lang/Math;->max(JJ)J

    move-result-wide p0

    return-wide p0
.end method

.method public static fadeOut(J)J
    .locals 6

    const-wide/16 v0, 0x4

    .line 57
    div-long v0, p0, v0

    const-wide/16 v2, 0x17c

    cmp-long v4, v0, v2

    if-lez v4, :cond_0

    move-wide v0, v2

    :cond_0
    const-wide/16 v2, 0xb4

    cmp-long v4, v0, v2

    if-gez v4, :cond_1

    move-wide v0, v2

    :cond_1
    const-wide/16 v2, 0x2

    mul-long v4, v0, v2

    cmp-long v4, v4, p0

    if-lez v4, :cond_2

    .line 60
    div-long v0, p0, v2

    :cond_2
    const-wide/16 p0, 0x1

    .line 61
    invoke-static {p0, p1, v0, v1}, Ljava/lang/Math;->max(JJ)J

    move-result-wide p0

    return-wide p0
.end method

.method public static frameCount(J)I
    .locals 3

    const-wide/16 v0, 0x0

    cmp-long v0, p0, v0

    if-gtz v0, :cond_0

    const/4 p0, 0x2

    return p0

    :cond_0
    long-to-double p0, p0

    const-wide/high16 v0, 0x404e000000000000L    # 60.0

    mul-double/2addr p0, v0

    const-wide v0, 0x408f400000000000L    # 1000.0

    div-double/2addr p0, v0

    .line 18
    invoke-static {p0, p1}, Ljava/lang/Math;->round(D)J

    move-result-wide p0

    const-wide/16 v0, 0x2328

    cmp-long v2, p0, v0

    if-lez v2, :cond_1

    move-wide p0, v0

    :cond_1
    const-wide/16 v0, 0x2

    cmp-long v2, p0, v0

    if-gez v2, :cond_2

    move-wide p0, v0

    :cond_2
    long-to-int p0, p0

    return p0
.end method

.method public static frameTimeMs(I)J
    .locals 4

    int-to-double v0, p0

    const-wide v2, 0x408f400000000000L    # 1000.0

    mul-double/2addr v0, v2

    const-wide/high16 v2, 0x404e000000000000L    # 60.0

    div-double/2addr v0, v2

    .line 27
    invoke-static {v0, v1}, Ljava/lang/Math;->round(D)J

    move-result-wide v0

    return-wide v0
.end method

.method public static local([J[JIJ)J
    .locals 2

    .line 42
    aget-wide v0, p0, p2

    sub-long/2addr p3, v0

    const-wide/16 v0, 0x0

    cmp-long p0, p3, v0

    if-gez p0, :cond_0

    move-wide p3, v0

    .line 44
    :cond_0
    aget-wide p0, p1, p2

    cmp-long p2, p3, p0

    if-lez p2, :cond_1

    move-wide p3, p0

    :cond_1
    return-wide p3
.end method

.method public static progress(JJ)F
    .locals 2

    const-wide/16 v0, 0x0

    cmp-long v0, p2, v0

    const/high16 v1, 0x3f800000    # 1.0f

    if-gtz v0, :cond_0

    return v1

    :cond_0
    long-to-float p0, p0

    long-to-float p1, p2

    div-float/2addr p0, p1

    const/4 p1, 0x0

    cmpg-float p2, p0, p1

    if-gez p2, :cond_1

    move p0, p1

    :cond_1
    cmpl-float p1, p0, v1

    if-lez p1, :cond_2

    goto :goto_0

    :cond_2
    move v1, p0

    :goto_0
    return v1
.end method

.method public static scale(JJ)F
    .locals 7

    const-wide/16 v0, 0x3

    .line 84
    div-long v0, p2, v0

    const-wide/16 v2, 0x578

    cmp-long v4, v0, v2

    if-lez v4, :cond_0

    move-wide v0, v2

    :cond_0
    const-wide/16 v2, 0x258

    cmp-long v4, v0, v2

    if-gez v4, :cond_1

    move-wide v0, v2

    :cond_1
    cmp-long v2, v0, p2

    if-lez v2, :cond_2

    move-wide v0, p2

    :cond_2
    const-wide/16 v2, 0x0

    cmp-long v4, v0, v2

    const/high16 v5, 0x3f800000    # 1.0f

    if-gtz v4, :cond_3

    move v4, v5

    goto :goto_0

    :cond_3
    long-to-float v4, p0

    long-to-float v6, v0

    div-float/2addr v4, v6

    :goto_0
    cmpl-float v6, v4, v5

    if-lez v6, :cond_4

    move v4, v5

    :cond_4
    const v6, 0x3d6147ae    # 0.055f

    .line 90
    invoke-static {v4}, Lapp/youssef/adhkar/AnimMath;->smooth(F)F

    move-result v4

    mul-float/2addr v4, v6

    const v6, 0x3f870a3d    # 1.055f

    sub-float/2addr v6, v4

    sub-long/2addr p2, v0

    cmp-long v2, p2, v2

    if-lez v2, :cond_6

    cmp-long v2, p0, v0

    if-lez v2, :cond_6

    sub-long/2addr p0, v0

    long-to-float p0, p0

    long-to-float p1, p2

    div-float/2addr p0, p1

    cmpl-float p1, p0, v5

    if-lez p1, :cond_5

    goto :goto_1

    :cond_5
    move v5, p0

    :goto_1
    const p0, 0x3c449ba6    # 0.012f

    mul-float/2addr v5, p0

    sub-float/2addr v6, v5

    :cond_6
    return v6
.end method

.method public static segAt([JJ)I
    .locals 5

    const/4 v0, 0x0

    move v1, v0

    .line 33
    :goto_0
    array-length v2, p0

    if-ge v0, v2, :cond_0

    .line 34
    aget-wide v2, p0, v0

    cmp-long v2, p1, v2

    if-ltz v2, :cond_0

    add-int/lit8 v1, v0, 0x1

    move v4, v1

    move v1, v0

    move v0, v4

    goto :goto_0

    :cond_0
    return v1
.end method

.method public static smooth(F)F
    .locals 2

    const/4 v0, 0x0

    cmpg-float v1, p0, v0

    if-gtz v1, :cond_0

    return v0

    :cond_0
    const/high16 v0, 0x3f800000    # 1.0f

    cmpl-float v1, p0, v0

    if-ltz v1, :cond_1

    return v0

    :cond_1
    mul-float v0, p0, p0

    const/high16 v1, 0x40000000    # 2.0f

    mul-float/2addr p0, v1

    const/high16 v1, 0x40400000    # 3.0f

    sub-float/2addr v1, p0

    mul-float/2addr v0, v1

    return v0
.end method
