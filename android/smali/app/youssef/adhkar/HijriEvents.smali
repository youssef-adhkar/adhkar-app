.class public Lapp/youssef/adhkar/HijriEvents;
.super Ljava/lang/Object;
.source "HijriEvents.java"


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lapp/youssef/adhkar/HijriEvents$Day;
    }
.end annotation


# direct methods
.method public constructor <init>()V
    .locals 0

    .line 11
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    return-void
.end method

.method public static due(Landroid/content/Context;J)[Ljava/lang/String;
    .locals 4

    .line 56
    invoke-static {p0, p1, p2}, Lapp/youssef/adhkar/HijriEvents;->hijri(Landroid/content/Context;J)Lapp/youssef/adhkar/HijriEvents$Day;

    move-result-object p0

    .line 57
    invoke-static {}, Ljava/util/Calendar;->getInstance()Ljava/util/Calendar;

    move-result-object v0

    .line 58
    invoke-virtual {v0, p1, p2}, Ljava/util/Calendar;->setTimeInMillis(J)V

    const/4 p1, 0x7

    .line 59
    invoke-virtual {v0, p1}, Ljava/util/Calendar;->get(I)I

    move-result p1

    const/4 p2, 0x6

    const/4 v0, 0x1

    if-ne p1, p2, :cond_0

    move p1, v0

    goto :goto_0

    :cond_0
    const/4 p1, 0x0

    .line 61
    :goto_0
    iget p2, p0, Lapp/youssef/adhkar/HijriEvents$Day;->m:I

    const/16 v1, 0x9

    if-ne p2, v1, :cond_3

    .line 62
    iget p2, p0, Lapp/youssef/adhkar/HijriEvents$Day;->d:I

    if-ne p2, v0, :cond_1

    const-string p0, "\u0631\u0645\u0636\u0627\u0646 \u0643\u0631\u064a\u0645"

    const-string p1, "\u0623\u0648\u0644 \u0623\u064a\u0627\u0645 \u0631\u0645\u0636\u0627\u0646. \u0627\u0644\u0644\u0647\u0645 \u0628\u0644\u0651\u063a\u0646\u0627 \u0635\u064a\u0627\u0645\u0647 \u0648\u0642\u064a\u0627\u0645\u0647."

    filled-new-array {p0, p1}, [Ljava/lang/String;

    move-result-object p0

    return-object p0

    .line 63
    :cond_1
    iget p2, p0, Lapp/youssef/adhkar/HijriEvents$Day;->d:I

    const/16 v2, 0x1b

    if-ne p2, v2, :cond_2

    const-string p0, "\u0644\u064a\u0644\u0629 \u0627\u0644\u0642\u062f\u0631 \u2014 \u0627\u0644\u062a\u0645\u0633\u0648\u0647\u0627"

    const-string p1, "\u0627\u062f\u0639\u064f: \u0627\u0644\u0644\u0647\u0645 \u0625\u0646\u0643 \u0639\u0641\u0648\u064c\u0651 \u062a\u062d\u0628 \u0627\u0644\u0639\u0641\u0648 \u0641\u0627\u0639\u0641\u064f \u0639\u0646\u064a."

    filled-new-array {p0, p1}, [Ljava/lang/String;

    move-result-object p0

    return-object p0

    .line 64
    :cond_2
    iget p2, p0, Lapp/youssef/adhkar/HijriEvents$Day;->d:I

    const/16 v2, 0x15

    if-lt p2, v2, :cond_3

    const-string p0, "\u0627\u0644\u0639\u0634\u0631 \u0627\u0644\u0623\u0648\u0627\u062e\u0631 \u0645\u0646 \u0631\u0645\u0636\u0627\u0646"

    const-string p1, "\u0627\u062c\u062a\u0647\u062f \u0627\u0644\u0644\u064a\u0644\u0629 \u0641\u064a \u0627\u0644\u0642\u064a\u0627\u0645 \u0648\u0627\u0644\u062f\u0639\u0627\u0621\u060c \u0648\u0644\u0648 \u0628\u0635\u0641\u062d\u0629 \u0648\u0627\u062d\u062f\u0629 \u0645\u0646 \u0627\u0644\u0642\u0631\u0622\u0646."

    filled-new-array {p0, p1}, [Ljava/lang/String;

    move-result-object p0

    return-object p0

    .line 66
    :cond_3
    iget p2, p0, Lapp/youssef/adhkar/HijriEvents$Day;->m:I

    const/16 v2, 0xa

    if-ne p2, v2, :cond_4

    iget p2, p0, Lapp/youssef/adhkar/HijriEvents$Day;->d:I

    if-ne p2, v0, :cond_4

    const-string p0, "\u0639\u064a\u062f \u0641\u0637\u0631 \u0645\u0628\u0627\u0631\u0643"

    const-string p1, "\u062a\u0642\u0628\u0651\u0644 \u0627\u0644\u0644\u0647 \u0645\u0646\u0643. \u0644\u0627 \u062a\u0646\u0633\u064e \u0632\u0643\u0627\u0629 \u0627\u0644\u0641\u0637\u0631 \u0648\u0623\u0630\u0643\u0627\u0631 \u0627\u0644\u0639\u064a\u062f."

    filled-new-array {p0, p1}, [Ljava/lang/String;

    move-result-object p0

    return-object p0

    .line 67
    :cond_4
    iget p2, p0, Lapp/youssef/adhkar/HijriEvents$Day;->m:I

    const/16 v3, 0xc

    if-ne p2, v3, :cond_7

    .line 68
    iget p2, p0, Lapp/youssef/adhkar/HijriEvents$Day;->d:I

    if-ne p2, v0, :cond_5

    const-string p0, "\u0623\u0648\u0644 \u0627\u0644\u0639\u0634\u0631 \u0645\u0646 \u0630\u064a \u0627\u0644\u062d\u062c\u0629"

    const-string p1, "\u0623\u064a\u0627\u0645 \u0627\u0644\u0639\u0645\u0644 \u0627\u0644\u0635\u0627\u0644\u062d \u0641\u064a\u0647\u0627 \u0623\u0639\u0638\u0645. \u0623\u0643\u062b\u0631 \u0645\u0646 \u0627\u0644\u062a\u0643\u0628\u064a\u0631 \u0648\u0627\u0644\u062a\u0647\u0644\u064a\u0644."

    filled-new-array {p0, p1}, [Ljava/lang/String;

    move-result-object p0

    return-object p0

    .line 69
    :cond_5
    iget p2, p0, Lapp/youssef/adhkar/HijriEvents$Day;->d:I

    if-ne p2, v1, :cond_6

    const-string p0, "\u064a\u0648\u0645 \u0639\u0631\u0641\u0629"

    const-string p1, "\u0635\u064a\u0627\u0645 \u064a\u0648\u0645 \u0639\u0631\u0641\u0629 \u064a\u0643\u0641\u0651\u0631 \u0633\u0646\u0629\u064b \u0645\u0627\u0636\u064a\u0629 \u0648\u0633\u0646\u0629\u064b \u0642\u0627\u062f\u0645\u0629 \u0644\u063a\u064a\u0631 \u0627\u0644\u062d\u0627\u062c."

    filled-new-array {p0, p1}, [Ljava/lang/String;

    move-result-object p0

    return-object p0

    .line 70
    :cond_6
    iget p2, p0, Lapp/youssef/adhkar/HijriEvents$Day;->d:I

    if-ne p2, v2, :cond_7

    const-string p0, "\u0639\u064a\u062f \u0623\u0636\u062d\u0649 \u0645\u0628\u0627\u0631\u0643"

    const-string p1, "\u062a\u0642\u0628\u0651\u0644 \u0627\u0644\u0644\u0647 \u0645\u0646\u0643\u060c \u0648\u0643\u0644 \u0639\u0627\u0645 \u0648\u0623\u0646\u062a \u0628\u062e\u064a\u0631."

    filled-new-array {p0, p1}, [Ljava/lang/String;

    move-result-object p0

    return-object p0

    .line 72
    :cond_7
    iget p2, p0, Lapp/youssef/adhkar/HijriEvents$Day;->m:I

    if-ne p2, v0, :cond_9

    iget p2, p0, Lapp/youssef/adhkar/HijriEvents$Day;->d:I

    if-eq p2, v1, :cond_8

    iget p2, p0, Lapp/youssef/adhkar/HijriEvents$Day;->d:I

    if-ne p2, v2, :cond_9

    :cond_8
    const-string p0, "\u0635\u064a\u0627\u0645 \u062a\u0627\u0633\u0648\u0639\u0627\u0621 \u0648\u0639\u0627\u0634\u0648\u0631\u0627\u0621"

    const-string p1, "\u0635\u064a\u0627\u0645 \u0639\u0627\u0634\u0648\u0631\u0627\u0621 \u064a\u0643\u0641\u0651\u0631 \u0627\u0644\u0633\u0646\u0629 \u0627\u0644\u0645\u0627\u0636\u064a\u0629."

    filled-new-array {p0, p1}, [Ljava/lang/String;

    move-result-object p0

    return-object p0

    .line 73
    :cond_9
    iget p2, p0, Lapp/youssef/adhkar/HijriEvents$Day;->d:I

    const/16 v0, 0xd

    if-eq p2, v0, :cond_c

    iget p2, p0, Lapp/youssef/adhkar/HijriEvents$Day;->d:I

    const/16 v0, 0xe

    if-eq p2, v0, :cond_c

    iget p2, p0, Lapp/youssef/adhkar/HijriEvents$Day;->d:I

    const/16 v0, 0xf

    if-ne p2, v0, :cond_a

    goto :goto_1

    :cond_a
    if-eqz p1, :cond_b

    const-string p0, "\u062c\u0645\u0639\u0629 \u0645\u0628\u0627\u0631\u0643\u0629"

    const-string p1, "\u0644\u0627 \u062a\u0646\u0633\u064e \u0642\u0631\u0627\u0621\u0629 \u0633\u0648\u0631\u0629 \u0627\u0644\u0643\u0647\u0641\u060c \u0648\u0627\u0644\u0625\u0643\u062b\u0627\u0631 \u0645\u0646 \u0627\u0644\u0635\u0644\u0627\u0629 \u0639\u0644\u0649 \u0627\u0644\u0646\u0628\u064a \ufdfa."

    .line 76
    filled-new-array {p0, p1}, [Ljava/lang/String;

    move-result-object p0

    return-object p0

    :cond_b
    const/4 p0, 0x0

    return-object p0

    .line 74
    :cond_c
    :goto_1
    iget p0, p0, Lapp/youssef/adhkar/HijriEvents$Day;->d:I

    new-instance p1, Ljava/lang/StringBuilder;

    const-string p2, "\u0627\u0644\u064a\u0648\u0645 "

    invoke-direct {p1, p2}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    invoke-virtual {p1, p0}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    const-string p0, " \u0645\u0646 \u0627\u0644\u0634\u0647\u0631 \u0627\u0644\u0647\u062c\u0631\u064a \u2014 \u0635\u064a\u0627\u0645 \u0627\u0644\u0623\u064a\u0627\u0645 \u0627\u0644\u0628\u064a\u0636 \u0633\u0646\u0651\u0629."

    invoke-virtual {p1, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    invoke-virtual {p1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    move-result-object p0

    const-string p1, "\u0627\u0644\u0623\u064a\u0627\u0645 \u0627\u0644\u0628\u064a\u0636"

    filled-new-array {p1, p0}, [Ljava/lang/String;

    move-result-object p0

    return-object p0
.end method

.method public static hijri(Landroid/content/Context;J)Lapp/youssef/adhkar/HijriEvents$Day;
    .locals 4

    .line 21
    :try_start_0
    new-instance p0, Landroid/icu/util/IslamicCalendar;

    new-instance v0, Landroid/icu/util/ULocale;

    const-string v1, "ar-SA@calendar=islamic-umalqura"

    invoke-direct {v0, v1}, Landroid/icu/util/ULocale;-><init>(Ljava/lang/String;)V

    invoke-direct {p0, v0}, Landroid/icu/util/IslamicCalendar;-><init>(Landroid/icu/util/ULocale;)V

    .line 23
    invoke-virtual {p0, p1, p2}, Landroid/icu/util/IslamicCalendar;->setTimeInMillis(J)V

    const/16 v0, 0x13

    .line 24
    invoke-virtual {p0, v0}, Landroid/icu/util/IslamicCalendar;->get(I)I

    move-result v0

    const/4 v1, 0x2

    .line 25
    invoke-virtual {p0, v1}, Landroid/icu/util/IslamicCalendar;->get(I)I

    move-result v1

    const/4 v2, 0x1

    add-int/2addr v1, v2

    const/4 v3, 0x5

    .line 26
    invoke-virtual {p0, v3}, Landroid/icu/util/IslamicCalendar;->get(I)I

    move-result p0

    const/16 v3, 0x514

    if-le v0, v3, :cond_0

    const/16 v3, 0x640

    if-ge v0, v3, :cond_0

    if-lt v1, v2, :cond_0

    const/16 v3, 0xc

    if-gt v1, v3, :cond_0

    if-lt p0, v2, :cond_0

    const/16 v2, 0x1e

    if-gt p0, v2, :cond_0

    .line 27
    new-instance v2, Lapp/youssef/adhkar/HijriEvents$Day;

    invoke-direct {v2, v0, v1, p0}, Lapp/youssef/adhkar/HijriEvents$Day;-><init>(III)V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    return-object v2

    .line 29
    :catchall_0
    :cond_0
    invoke-static {p1, p2}, Lapp/youssef/adhkar/HijriEvents;->tabular(J)Lapp/youssef/adhkar/HijriEvents$Day;

    move-result-object p0

    return-object p0
.end method

.method private static tabular(J)Lapp/youssef/adhkar/HijriEvents$Day;
    .locals 8

    const-string v0, "UTC"

    .line 34
    invoke-static {v0}, Ljava/util/TimeZone;->getTimeZone(Ljava/lang/String;)Ljava/util/TimeZone;

    move-result-object v0

    invoke-static {v0}, Ljava/util/Calendar;->getInstance(Ljava/util/TimeZone;)Ljava/util/Calendar;

    move-result-object v0

    .line 35
    invoke-virtual {v0, p0, p1}, Ljava/util/Calendar;->setTimeInMillis(J)V

    const/4 p0, 0x1

    .line 36
    invoke-virtual {v0, p0}, Ljava/util/Calendar;->get(I)I

    move-result p1

    const/4 v1, 0x2

    invoke-virtual {v0, v1}, Ljava/util/Calendar;->get(I)I

    move-result v2

    add-int/2addr v2, p0

    const/4 v3, 0x5

    invoke-virtual {v0, v3}, Ljava/util/Calendar;->get(I)I

    move-result v0

    add-int/lit16 v3, p1, 0x12c0

    add-int/lit8 v4, v2, -0xe

    const/16 v5, 0xc

    .line 37
    div-int/2addr v4, v5

    add-int/2addr v3, v4

    mul-int/lit16 v3, v3, 0x5b5

    div-int/lit8 v3, v3, 0x4

    int-to-double v6, v3

    invoke-static {v6, v7}, Ljava/lang/Math;->floor(D)D

    move-result-wide v6

    sub-int/2addr v2, v1

    mul-int/lit8 v1, v4, 0xc

    sub-int/2addr v2, v1

    mul-int/lit16 v2, v2, 0x16f

    div-int/2addr v2, v5

    int-to-double v1, v2

    .line 38
    invoke-static {v1, v2}, Ljava/lang/Math;->floor(D)D

    move-result-wide v1

    add-double/2addr v6, v1

    add-int/lit16 p1, p1, 0x1324

    add-int/2addr p1, v4

    div-int/lit8 p1, p1, 0x64

    int-to-double v1, p1

    .line 39
    invoke-static {v1, v2}, Ljava/lang/Math;->floor(D)D

    move-result-wide v1

    const-wide/high16 v3, 0x4008000000000000L    # 3.0

    mul-double/2addr v1, v3

    const-wide/high16 v3, 0x4010000000000000L    # 4.0

    div-double/2addr v1, v3

    invoke-static {v1, v2}, Ljava/lang/Math;->floor(D)D

    move-result-wide v1

    sub-double/2addr v6, v1

    int-to-double v0, v0

    add-double/2addr v6, v0

    const-wide v0, 0x40df52c000000000L    # 32075.0

    sub-double/2addr v6, v0

    double-to-int p1, v6

    const v0, 0x1dbb18

    sub-int/2addr p1, v0

    add-int/lit16 p1, p1, 0x2988

    add-int/lit8 v0, p1, -0x1

    int-to-double v0, v0

    const-wide v2, 0x40c4c38000000000L    # 10631.0

    div-double/2addr v0, v2

    .line 42
    invoke-static {v0, v1}, Ljava/lang/Math;->floor(D)D

    move-result-wide v0

    double-to-int v0, v0

    mul-int/lit16 v1, v0, 0x2987

    sub-int/2addr p1, v1

    add-int/lit16 p1, p1, 0x162

    rsub-int v1, p1, 0x2ae9

    int-to-double v1, v1

    const-wide v3, 0x40b4c40000000000L    # 5316.0

    div-double/2addr v1, v3

    .line 44
    invoke-static {v1, v2}, Ljava/lang/Math;->floor(D)D

    move-result-wide v1

    double-to-int v1, v1

    mul-int/lit8 v2, p1, 0x32

    int-to-double v2, v2

    const-wide v6, 0x40d14dc000000000L    # 17719.0

    div-double/2addr v2, v6

    invoke-static {v2, v3}, Ljava/lang/Math;->floor(D)D

    move-result-wide v2

    double-to-int v2, v2

    mul-int/2addr v1, v2

    int-to-double v2, p1

    const-wide v6, 0x40b6260000000000L    # 5670.0

    div-double/2addr v2, v6

    .line 45
    invoke-static {v2, v3}, Ljava/lang/Math;->floor(D)D

    move-result-wide v2

    double-to-int v2, v2

    mul-int/lit8 v3, p1, 0x2b

    int-to-double v3, v3

    const-wide v6, 0x40cdc30000000000L    # 15238.0

    div-double/2addr v3, v6

    invoke-static {v3, v4}, Ljava/lang/Math;->floor(D)D

    move-result-wide v3

    double-to-int v3, v3

    mul-int/2addr v2, v3

    add-int/2addr v1, v2

    rsub-int/lit8 v2, v1, 0x1e

    int-to-double v2, v2

    const-wide/high16 v6, 0x402e000000000000L    # 15.0

    div-double/2addr v2, v6

    .line 46
    invoke-static {v2, v3}, Ljava/lang/Math;->floor(D)D

    move-result-wide v2

    double-to-int v2, v2

    mul-int/lit16 v3, v1, 0x4537

    int-to-double v3, v3

    const-wide/high16 v6, 0x4049000000000000L    # 50.0

    div-double/2addr v3, v6

    invoke-static {v3, v4}, Ljava/lang/Math;->floor(D)D

    move-result-wide v3

    double-to-int v3, v3

    mul-int/2addr v2, v3

    sub-int/2addr p1, v2

    int-to-double v2, v1

    const-wide/high16 v6, 0x4030000000000000L    # 16.0

    div-double/2addr v2, v6

    .line 47
    invoke-static {v2, v3}, Ljava/lang/Math;->floor(D)D

    move-result-wide v2

    double-to-int v2, v2

    mul-int/lit16 v1, v1, 0x3b86

    int-to-double v3, v1

    const-wide v6, 0x4045800000000000L    # 43.0

    div-double/2addr v3, v6

    invoke-static {v3, v4}, Ljava/lang/Math;->floor(D)D

    move-result-wide v3

    double-to-int v1, v3

    mul-int/2addr v2, v1

    sub-int/2addr p1, v2

    add-int/lit8 p1, p1, 0x1d

    mul-int/lit8 v1, p1, 0x18

    int-to-double v1, v1

    const-wide v3, 0x4086280000000000L    # 709.0

    div-double/2addr v1, v3

    .line 48
    invoke-static {v1, v2}, Ljava/lang/Math;->floor(D)D

    move-result-wide v1

    double-to-int v1, v1

    mul-int/lit16 v2, v1, 0x2c5

    int-to-double v2, v2

    const-wide/high16 v6, 0x4038000000000000L    # 24.0

    div-double/2addr v2, v6

    .line 49
    invoke-static {v2, v3}, Ljava/lang/Math;->floor(D)D

    move-result-wide v2

    double-to-int v2, v2

    sub-int/2addr p1, v2

    const/16 v2, 0x1e

    mul-int/2addr v0, v2

    add-int/lit8 v3, v1, -0x1

    int-to-double v3, v3

    const-wide/high16 v6, 0x4028000000000000L    # 12.0

    div-double/2addr v3, v6

    .line 50
    invoke-static {v3, v4}, Ljava/lang/Math;->floor(D)D

    move-result-wide v3

    double-to-int v3, v3

    add-int/2addr v0, v3

    .line 51
    new-instance v3, Lapp/youssef/adhkar/HijriEvents$Day;

    invoke-static {v5, v1}, Ljava/lang/Math;->min(II)I

    move-result v1

    invoke-static {p0, v1}, Ljava/lang/Math;->max(II)I

    move-result v1

    invoke-static {v2, p1}, Ljava/lang/Math;->min(II)I

    move-result p1

    invoke-static {p0, p1}, Ljava/lang/Math;->max(II)I

    move-result p0

    invoke-direct {v3, v0, v1, p0}, Lapp/youssef/adhkar/HijriEvents$Day;-><init>(III)V

    return-object v3
.end method
