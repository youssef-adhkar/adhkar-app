.class public final Lapp/youssef/adhkar/PrayerTimes;
.super Ljava/lang/Object;
.source "PrayerTimes.java"


# static fields
.field public static final ASR:I = 0x3

.field private static final ASR_FACTOR:D = 1.0

.field public static final DHUHR:I = 0x2

.field public static final FAJR:I = 0x0

.field private static final FAJR_ANGLE:D = 19.5

.field public static final ISHA:I = 0x5

.field private static final ISHA_ANGLE:D = 17.5

.field public static LAT:D = 30.0444

.field public static LON:D = 31.2357

.field public static final MAGHRIB:I = 0x4

.field public static final NAMES:[Ljava/lang/String;

.field private static final RISE_SET_ANGLE:D = 0.833

.field public static final SUNRISE:I = 0x1


# direct methods
.method static constructor <clinit>()V
    .locals 6

    const-string v0, "\u0627\u0644\u0641\u062c\u0631"

    const-string v1, "\u0627\u0644\u0634\u0631\u0648\u0642"

    const-string v2, "\u0627\u0644\u0638\u0647\u0631"

    const-string v3, "\u0627\u0644\u0639\u0635\u0631"

    const-string v4, "\u0627\u0644\u0645\u063a\u0631\u0628"

    const-string v5, "\u0627\u0644\u0639\u0634\u0627\u0621"

    .line 32
    filled-new-array/range {v0 .. v5}, [Ljava/lang/String;

    move-result-object v0

    sput-object v0, Lapp/youssef/adhkar/PrayerTimes;->NAMES:[Ljava/lang/String;

    return-void
.end method

.method private constructor <init>()V
    .locals 0

    .line 41
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    return-void
.end method

.method public static applySaved(Landroid/content/Context;)V
    .locals 4

    :try_start_0
    const-string v0, "youssef"

    const/4 v1, 0x0

    .line 18
    invoke-virtual {p0, v0, v1}, Landroid/content/Context;->getSharedPreferences(Ljava/lang/String;I)Landroid/content/SharedPreferences;

    move-result-object p0

    const-string v0, "loc_lat"

    const v1, 0x41f05aee

    .line 19
    invoke-interface {p0, v0, v1}, Landroid/content/SharedPreferences;->getFloat(Ljava/lang/String;F)F

    move-result v0

    float-to-double v0, v0

    const-string v2, "loc_lon"

    const v3, 0x41f9e2b7

    invoke-interface {p0, v2, v3}, Landroid/content/SharedPreferences;->getFloat(Ljava/lang/String;F)F

    move-result p0

    float-to-double v2, p0

    invoke-static {v0, v1, v2, v3}, Lapp/youssef/adhkar/PrayerTimes;->setLocation(DD)V
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    :catch_0
    return-void
.end method

.method private static asrTime(DDD)D
    .locals 7

    add-double v0, p0, p4

    .line 93
    invoke-static {v0, v1}, Lapp/youssef/adhkar/PrayerTimes;->sunPosition(D)[D

    move-result-object v0

    const/4 v1, 0x0

    aget-wide v1, v0, v1

    .line 94
    sget-wide v3, Lapp/youssef/adhkar/PrayerTimes;->LAT:D

    sub-double/2addr v3, v1

    invoke-static {v3, v4}, Ljava/lang/Math;->abs(D)D

    move-result-wide v0

    invoke-static {v0, v1}, Lapp/youssef/adhkar/PrayerTimes;->dtan(D)D

    move-result-wide v0

    add-double/2addr p2, v0

    invoke-static {p2, p3}, Lapp/youssef/adhkar/PrayerTimes;->darccot(D)D

    move-result-wide p2

    neg-double v2, p2

    const/4 v6, 0x0

    move-wide v0, p0

    move-wide v4, p4

    .line 95
    invoke-static/range {v0 .. v6}, Lapp/youssef/adhkar/PrayerTimes;->sunAngleTime(DDDZ)D

    move-result-wide p0

    return-wide p0
.end method

.method private static darccos(D)D
    .locals 0

    .line 47
    invoke-static {p0, p1}, Ljava/lang/Math;->acos(D)D

    move-result-wide p0

    invoke-static {p0, p1}, Ljava/lang/Math;->toDegrees(D)D

    move-result-wide p0

    return-wide p0
.end method

.method private static darccot(D)D
    .locals 2

    const-wide/high16 v0, 0x3ff0000000000000L    # 1.0

    div-double/2addr v0, p0

    .line 49
    invoke-static {v0, v1}, Ljava/lang/Math;->atan(D)D

    move-result-wide p0

    invoke-static {p0, p1}, Ljava/lang/Math;->toDegrees(D)D

    move-result-wide p0

    return-wide p0
.end method

.method private static darcsin(D)D
    .locals 0

    .line 46
    invoke-static {p0, p1}, Ljava/lang/Math;->asin(D)D

    move-result-wide p0

    invoke-static {p0, p1}, Ljava/lang/Math;->toDegrees(D)D

    move-result-wide p0

    return-wide p0
.end method

.method private static darctan2(DD)D
    .locals 0

    .line 48
    invoke-static {p0, p1, p2, p3}, Ljava/lang/Math;->atan2(DD)D

    move-result-wide p0

    invoke-static {p0, p1}, Ljava/lang/Math;->toDegrees(D)D

    move-result-wide p0

    return-wide p0
.end method

.method private static dcos(D)D
    .locals 0

    .line 44
    invoke-static {p0, p1}, Ljava/lang/Math;->toRadians(D)D

    move-result-wide p0

    invoke-static {p0, p1}, Ljava/lang/Math;->cos(D)D

    move-result-wide p0

    return-wide p0
.end method

.method private static dsin(D)D
    .locals 0

    .line 43
    invoke-static {p0, p1}, Ljava/lang/Math;->toRadians(D)D

    move-result-wide p0

    invoke-static {p0, p1}, Ljava/lang/Math;->sin(D)D

    move-result-wide p0

    return-wide p0
.end method

.method private static dtan(D)D
    .locals 0

    .line 45
    invoke-static {p0, p1}, Ljava/lang/Math;->toRadians(D)D

    move-result-wide p0

    invoke-static {p0, p1}, Ljava/lang/Math;->tan(D)D

    move-result-wide p0

    return-wide p0
.end method

.method public static extras(JLjava/util/TimeZone;)[J
    .locals 13

    .line 151
    invoke-static {p0, p1, p2}, Lapp/youssef/adhkar/PrayerTimes;->times(JLjava/util/TimeZone;)[J

    move-result-object v0

    const-wide/32 v1, 0x5265c00

    add-long/2addr p0, v1

    .line 152
    invoke-static {p0, p1, p2}, Lapp/youssef/adhkar/PrayerTimes;->times(JLjava/util/TimeZone;)[J

    move-result-object p0

    const/4 p1, 0x4

    .line 153
    aget-wide v1, v0, p1

    const/4 p2, 0x0

    .line 154
    aget-wide v3, p0, p2

    sub-long v5, v3, v1

    .line 156
    aget-wide v7, v0, p2

    const-wide/32 v9, 0x927c0

    sub-long/2addr v7, v9

    const-wide/16 v9, 0x2

    .line 157
    div-long v11, v5, v9

    add-long/2addr v11, v1

    mul-long/2addr v5, v9

    const-wide/16 v9, 0x3

    .line 158
    div-long/2addr v5, v9

    add-long/2addr v5, v1

    const/4 p0, 0x5

    new-array p0, p0, [J

    aput-wide v7, p0, p2

    const/4 p2, 0x1

    aput-wide v11, p0, p2

    const/4 p2, 0x2

    aput-wide v5, p0, p2

    const/4 p2, 0x3

    aput-wide v1, p0, p2

    aput-wide v3, p0, p1

    return-object p0
.end method

.method private static fix(DD)D
    .locals 2

    div-double v0, p0, p2

    .line 52
    invoke-static {v0, v1}, Ljava/lang/Math;->floor(D)D

    move-result-wide v0

    mul-double/2addr v0, p2

    sub-double/2addr p0, v0

    const-wide/16 v0, 0x0

    cmpg-double v0, p0, v0

    if-gez v0, :cond_0

    add-double/2addr p0, p2

    :cond_0
    return-wide p0
.end method

.method private static fixAngle(D)D
    .locals 2

    const-wide v0, 0x4076800000000000L    # 360.0

    .line 55
    invoke-static {p0, p1, v0, v1}, Lapp/youssef/adhkar/PrayerTimes;->fix(DD)D

    move-result-wide p0

    return-wide p0
.end method

.method private static fixHour(D)D
    .locals 2

    const-wide/high16 v0, 0x4038000000000000L    # 24.0

    .line 56
    invoke-static {p0, p1, v0, v1}, Lapp/youssef/adhkar/PrayerTimes;->fix(DD)D

    move-result-wide p0

    return-wide p0
.end method

.method private static julian(III)D
    .locals 6

    const/4 v0, 0x2

    if-gt p1, v0, :cond_0

    add-int/lit8 p0, p0, -0x1

    add-int/lit8 p1, p1, 0xc

    :cond_0
    int-to-double v0, p0

    const-wide/high16 v2, 0x4059000000000000L    # 100.0

    div-double/2addr v0, v2

    .line 60
    invoke-static {v0, v1}, Ljava/lang/Math;->floor(D)D

    move-result-wide v0

    const-wide/high16 v2, 0x4000000000000000L    # 2.0

    sub-double/2addr v2, v0

    const-wide/high16 v4, 0x4010000000000000L    # 4.0

    div-double/2addr v0, v4

    .line 61
    invoke-static {v0, v1}, Ljava/lang/Math;->floor(D)D

    move-result-wide v0

    add-double/2addr v2, v0

    add-int/lit16 p0, p0, 0x126c

    int-to-double v0, p0

    const-wide v4, 0x4076d40000000000L    # 365.25

    mul-double/2addr v0, v4

    .line 62
    invoke-static {v0, v1}, Ljava/lang/Math;->floor(D)D

    move-result-wide v0

    add-int/lit8 p1, p1, 0x1

    int-to-double p0, p1

    const-wide v4, 0x403e99a027525461L    # 30.6001

    mul-double/2addr p0, v4

    invoke-static {p0, p1}, Ljava/lang/Math;->floor(D)D

    move-result-wide p0

    add-double/2addr v0, p0

    int-to-double p0, p2

    add-double/2addr v0, p0

    add-double/2addr v0, v2

    const-wide p0, 0x4097d20000000000L    # 1524.5

    sub-double/2addr v0, p0

    return-wide v0
.end method

.method private static midDay(DD)D
    .locals 2

    add-double/2addr p0, p2

    .line 79
    invoke-static {p0, p1}, Lapp/youssef/adhkar/PrayerTimes;->sunPosition(D)[D

    move-result-object p0

    const/4 p1, 0x1

    aget-wide p1, p0, p1

    const-wide/high16 v0, 0x4028000000000000L    # 12.0

    sub-double/2addr v0, p1

    invoke-static {v0, v1}, Lapp/youssef/adhkar/PrayerTimes;->fixHour(D)D

    move-result-wide p0

    return-wide p0
.end method

.method public static nextIndex(JLjava/util/TimeZone;)I
    .locals 4

    .line 137
    invoke-static {p0, p1, p2}, Lapp/youssef/adhkar/PrayerTimes;->times(JLjava/util/TimeZone;)[J

    move-result-object p2

    const/4 v0, 0x0

    move v1, v0

    :goto_0
    const/4 v2, 0x6

    if-ge v1, v2, :cond_1

    .line 138
    aget-wide v2, p2, v1

    cmp-long v2, v2, p0

    if-lez v2, :cond_0

    return v1

    :cond_0
    add-int/lit8 v1, v1, 0x1

    goto :goto_0

    :cond_1
    return v0
.end method

.method public static nextTime(JLjava/util/TimeZone;)J
    .locals 6

    .line 143
    invoke-static {p0, p1, p2}, Lapp/youssef/adhkar/PrayerTimes;->times(JLjava/util/TimeZone;)[J

    move-result-object v0

    const/4 v1, 0x0

    move v2, v1

    :goto_0
    const/4 v3, 0x6

    if-ge v2, v3, :cond_1

    .line 144
    aget-wide v3, v0, v2

    cmp-long v5, v3, p0

    if-lez v5, :cond_0

    return-wide v3

    :cond_0
    add-int/lit8 v2, v2, 0x1

    goto :goto_0

    :cond_1
    const-wide/32 v2, 0x5265c00

    add-long/2addr p0, v2

    .line 145
    invoke-static {p0, p1, p2}, Lapp/youssef/adhkar/PrayerTimes;->times(JLjava/util/TimeZone;)[J

    move-result-object p0

    .line 146
    aget-wide p1, p0, v1

    return-wide p1
.end method

.method public static qibla()D
    .locals 10

    const-wide v0, 0x40356c28f5c28f5cL    # 21.4225

    .line 164
    invoke-static {v0, v1}, Ljava/lang/Math;->toRadians(D)D

    move-result-wide v0

    const-wide v2, 0x4043e9c0ebedfa44L    # 39.8262

    invoke-static {v2, v3}, Ljava/lang/Math;->toRadians(D)D

    move-result-wide v2

    .line 165
    sget-wide v4, Lapp/youssef/adhkar/PrayerTimes;->LAT:D

    invoke-static {v4, v5}, Ljava/lang/Math;->toRadians(D)D

    move-result-wide v4

    sget-wide v6, Lapp/youssef/adhkar/PrayerTimes;->LON:D

    invoke-static {v6, v7}, Ljava/lang/Math;->toRadians(D)D

    move-result-wide v6

    sub-double/2addr v2, v6

    .line 167
    invoke-static {v2, v3}, Ljava/lang/Math;->sin(D)D

    move-result-wide v6

    .line 168
    invoke-static {v4, v5}, Ljava/lang/Math;->cos(D)D

    move-result-wide v8

    invoke-static {v0, v1}, Ljava/lang/Math;->tan(D)D

    move-result-wide v0

    mul-double/2addr v8, v0

    invoke-static {v4, v5}, Ljava/lang/Math;->sin(D)D

    move-result-wide v0

    invoke-static {v2, v3}, Ljava/lang/Math;->cos(D)D

    move-result-wide v2

    mul-double/2addr v0, v2

    sub-double/2addr v8, v0

    .line 169
    invoke-static {v6, v7, v8, v9}, Ljava/lang/Math;->atan2(DD)D

    move-result-wide v0

    invoke-static {v0, v1}, Ljava/lang/Math;->toDegrees(D)D

    move-result-wide v0

    const-wide v2, 0x4076800000000000L    # 360.0

    add-double/2addr v0, v2

    rem-double/2addr v0, v2

    return-wide v0
.end method

.method public static setLocation(DD)V
    .locals 0

    .line 13
    sput-wide p0, Lapp/youssef/adhkar/PrayerTimes;->LAT:D

    sput-wide p2, Lapp/youssef/adhkar/PrayerTimes;->LON:D

    return-void
.end method

.method private static sunAngleTime(DDDZ)D
    .locals 5

    add-double v0, p0, p4

    .line 83
    invoke-static {v0, v1}, Lapp/youssef/adhkar/PrayerTimes;->sunPosition(D)[D

    move-result-object v0

    const/4 v1, 0x0

    aget-wide v1, v0, v1

    .line 84
    invoke-static {p0, p1, p4, p5}, Lapp/youssef/adhkar/PrayerTimes;->midDay(DD)D

    move-result-wide p0

    .line 85
    invoke-static {p2, p3}, Lapp/youssef/adhkar/PrayerTimes;->dsin(D)D

    move-result-wide p2

    neg-double p2, p2

    invoke-static {v1, v2}, Lapp/youssef/adhkar/PrayerTimes;->dsin(D)D

    move-result-wide p4

    sget-wide v3, Lapp/youssef/adhkar/PrayerTimes;->LAT:D

    invoke-static {v3, v4}, Lapp/youssef/adhkar/PrayerTimes;->dsin(D)D

    move-result-wide v3

    mul-double/2addr p4, v3

    sub-double/2addr p2, p4

    invoke-static {v1, v2}, Lapp/youssef/adhkar/PrayerTimes;->dcos(D)D

    move-result-wide p4

    sget-wide v0, Lapp/youssef/adhkar/PrayerTimes;->LAT:D

    invoke-static {v0, v1}, Lapp/youssef/adhkar/PrayerTimes;->dcos(D)D

    move-result-wide v0

    mul-double/2addr p4, v0

    div-double/2addr p2, p4

    const-wide/high16 p4, 0x3ff0000000000000L    # 1.0

    cmpl-double v0, p2, p4

    if-lez v0, :cond_0

    move-wide p2, p4

    :cond_0
    const-wide/high16 p4, -0x4010000000000000L    # -1.0

    cmpg-double v0, p2, p4

    if-gez v0, :cond_1

    move-wide p2, p4

    .line 88
    :cond_1
    invoke-static {p2, p3}, Lapp/youssef/adhkar/PrayerTimes;->darccos(D)D

    move-result-wide p2

    const-wide/high16 p4, 0x402e000000000000L    # 15.0

    div-double/2addr p2, p4

    if-eqz p6, :cond_2

    neg-double p2, p2

    :cond_2
    add-double/2addr p0, p2

    return-wide p0
.end method

.method private static sunPosition(D)[D
    .locals 8

    const-wide v0, 0x4142b42c80000000L    # 2451545.0

    sub-double/2addr p0, v0

    const-wide v0, 0x3fef8a099930e901L    # 0.98560028

    mul-double/2addr v0, p0

    const-wide v2, 0x40765876c8b43958L    # 357.529

    add-double/2addr v0, v2

    .line 68
    invoke-static {v0, v1}, Lapp/youssef/adhkar/PrayerTimes;->fixAngle(D)D

    move-result-wide v0

    const-wide v2, 0x3fef8a6c5512d6f2L    # 0.98564736

    mul-double/2addr v2, p0

    const-wide v4, 0x4071875810624dd3L    # 280.459

    add-double/2addr v2, v4

    .line 69
    invoke-static {v2, v3}, Lapp/youssef/adhkar/PrayerTimes;->fixAngle(D)D

    move-result-wide v2

    const-wide v4, 0x3ffea3d70a3d70a4L    # 1.915

    .line 70
    invoke-static {v0, v1}, Lapp/youssef/adhkar/PrayerTimes;->dsin(D)D

    move-result-wide v6

    mul-double/2addr v6, v4

    add-double/2addr v6, v2

    const-wide/high16 v4, 0x4000000000000000L    # 2.0

    mul-double/2addr v0, v4

    invoke-static {v0, v1}, Lapp/youssef/adhkar/PrayerTimes;->dsin(D)D

    move-result-wide v0

    const-wide v4, 0x3f947ae147ae147bL    # 0.02

    mul-double/2addr v0, v4

    add-double/2addr v6, v0

    invoke-static {v6, v7}, Lapp/youssef/adhkar/PrayerTimes;->fixAngle(D)D

    move-result-wide v0

    const-wide v4, 0x3e9828c0be769dc1L    # 3.6E-7

    mul-double/2addr p0, v4

    const-wide v4, 0x403770624dd2f1aaL    # 23.439

    sub-double/2addr v4, p0

    .line 72
    invoke-static {v4, v5}, Lapp/youssef/adhkar/PrayerTimes;->dcos(D)D

    move-result-wide p0

    invoke-static {v0, v1}, Lapp/youssef/adhkar/PrayerTimes;->dsin(D)D

    move-result-wide v6

    mul-double/2addr p0, v6

    invoke-static {v0, v1}, Lapp/youssef/adhkar/PrayerTimes;->dcos(D)D

    move-result-wide v6

    invoke-static {p0, p1, v6, v7}, Lapp/youssef/adhkar/PrayerTimes;->darctan2(DD)D

    move-result-wide p0

    const-wide/high16 v6, 0x402e000000000000L    # 15.0

    div-double/2addr p0, v6

    invoke-static {p0, p1}, Lapp/youssef/adhkar/PrayerTimes;->fixHour(D)D

    move-result-wide p0

    div-double/2addr v2, v6

    sub-double/2addr v2, p0

    .line 74
    invoke-static {v4, v5}, Lapp/youssef/adhkar/PrayerTimes;->dsin(D)D

    move-result-wide p0

    invoke-static {v0, v1}, Lapp/youssef/adhkar/PrayerTimes;->dsin(D)D

    move-result-wide v0

    mul-double/2addr p0, v0

    invoke-static {p0, p1}, Lapp/youssef/adhkar/PrayerTimes;->darcsin(D)D

    move-result-wide p0

    const/4 v0, 0x2

    new-array v0, v0, [D

    const/4 v1, 0x0

    aput-wide p0, v0, v1

    const/4 p0, 0x1

    aput-wide v2, v0, p0

    return-object v0
.end method

.method public static times(JLjava/util/TimeZone;)[J
    .locals 32

    .line 100
    invoke-static/range {p2 .. p2}, Ljava/util/Calendar;->getInstance(Ljava/util/TimeZone;)Ljava/util/Calendar;

    move-result-object v0

    move-wide/from16 v1, p0

    .line 101
    invoke-virtual {v0, v1, v2}, Ljava/util/Calendar;->setTimeInMillis(J)V

    const/4 v1, 0x1

    .line 102
    invoke-virtual {v0, v1}, Ljava/util/Calendar;->get(I)I

    move-result v9

    const/4 v10, 0x2

    .line 103
    invoke-virtual {v0, v10}, Ljava/util/Calendar;->get(I)I

    move-result v2

    add-int/lit8 v11, v2, 0x1

    const/4 v12, 0x5

    .line 104
    invoke-virtual {v0, v12}, Ljava/util/Calendar;->get(I)I

    move-result v0

    .line 106
    invoke-static/range {p2 .. p2}, Ljava/util/Calendar;->getInstance(Ljava/util/TimeZone;)Ljava/util/Calendar;

    move-result-object v13

    .line 107
    invoke-virtual {v13}, Ljava/util/Calendar;->clear()V

    add-int/lit8 v4, v11, -0x1

    const/4 v6, 0x0

    const/4 v7, 0x0

    const/4 v8, 0x0

    move-object v2, v13

    move v3, v9

    move v5, v0

    .line 108
    invoke-virtual/range {v2 .. v8}, Ljava/util/Calendar;->set(IIIIII)V

    .line 109
    invoke-virtual {v13}, Ljava/util/Calendar;->getTimeInMillis()J

    move-result-wide v2

    move-object/from16 v4, p2

    .line 110
    invoke-virtual {v4, v2, v3}, Ljava/util/TimeZone;->getOffset(J)I

    move-result v4

    int-to-double v4, v4

    const-wide v6, 0x414b774000000000L    # 3600000.0

    div-double/2addr v4, v6

    .line 112
    invoke-static {v9, v11, v0}, Lapp/youssef/adhkar/PrayerTimes;->julian(III)D

    move-result-wide v8

    sget-wide v13, Lapp/youssef/adhkar/PrayerTimes;->LON:D

    const-wide v15, 0x4076800000000000L    # 360.0

    div-double/2addr v13, v15

    sub-double/2addr v8, v13

    const/4 v0, 0x6

    new-array v11, v0, [D

    .line 113
    fill-array-data v11, :array_0

    const/4 v13, 0x0

    move v14, v13

    :goto_0
    if-ge v14, v10, :cond_1

    new-array v15, v0, [D

    move v6, v13

    :goto_1
    if-ge v6, v0, :cond_0

    .line 116
    aget-wide v16, v11, v6

    const-wide/high16 v18, 0x4038000000000000L    # 24.0

    div-double v16, v16, v18

    aput-wide v16, v15, v6

    add-int/lit8 v6, v6, 0x1

    goto :goto_1

    :cond_0
    const-wide v17, 0x4033800000000000L    # 19.5

    aget-wide v19, v15, v13

    const/16 v21, 0x1

    move-object v6, v15

    move-wide v15, v8

    .line 117
    invoke-static/range {v15 .. v21}, Lapp/youssef/adhkar/PrayerTimes;->sunAngleTime(DDDZ)D

    move-result-wide v22

    const-wide v17, 0x3feaa7ef9db22d0eL    # 0.833

    aget-wide v19, v6, v1

    .line 118
    invoke-static/range {v15 .. v21}, Lapp/youssef/adhkar/PrayerTimes;->sunAngleTime(DDDZ)D

    move-result-wide v24

    move-wide/from16 v26, v2

    aget-wide v1, v6, v10

    .line 119
    invoke-static {v8, v9, v1, v2}, Lapp/youssef/adhkar/PrayerTimes;->midDay(DD)D

    move-result-wide v1

    const-wide/high16 v17, 0x3ff0000000000000L    # 1.0

    const/4 v3, 0x3

    aget-wide v19, v6, v3

    .line 120
    invoke-static/range {v15 .. v20}, Lapp/youssef/adhkar/PrayerTimes;->asrTime(DDD)D

    move-result-wide v28

    const-wide v17, 0x3feaa7ef9db22d0eL    # 0.833

    const/4 v11, 0x4

    aget-wide v19, v6, v11

    const/16 v21, 0x0

    .line 121
    invoke-static/range {v15 .. v21}, Lapp/youssef/adhkar/PrayerTimes;->sunAngleTime(DDDZ)D

    move-result-wide v30

    const-wide v17, 0x4031800000000000L    # 17.5

    aget-wide v19, v6, v12

    .line 122
    invoke-static/range {v15 .. v21}, Lapp/youssef/adhkar/PrayerTimes;->sunAngleTime(DDDZ)D

    move-result-wide v15

    new-array v6, v0, [D

    aput-wide v22, v6, v13

    const/4 v7, 0x1

    aput-wide v24, v6, v7

    aput-wide v1, v6, v10

    aput-wide v28, v6, v3

    aput-wide v30, v6, v11

    aput-wide v15, v6, v12

    add-int/lit8 v14, v14, 0x1

    move-object v11, v6

    move v1, v7

    move-wide/from16 v2, v26

    const-wide v6, 0x414b774000000000L    # 3600000.0

    goto :goto_0

    :cond_1
    move-wide/from16 v26, v2

    new-array v1, v0, [J

    :goto_2
    if-ge v13, v0, :cond_2

    .line 127
    aget-wide v2, v11, v13

    add-double/2addr v2, v4

    sget-wide v6, Lapp/youssef/adhkar/PrayerTimes;->LON:D

    const-wide/high16 v8, 0x402e000000000000L    # 15.0

    div-double/2addr v6, v8

    sub-double/2addr v2, v6

    const-wide v6, 0x414b774000000000L    # 3600000.0

    mul-double/2addr v2, v6

    const-wide v8, 0x40ed4c0000000000L    # 60000.0

    div-double/2addr v2, v8

    .line 130
    invoke-static {v2, v3}, Ljava/lang/Math;->round(D)J

    move-result-wide v2

    const-wide/32 v8, 0xea60

    mul-long/2addr v2, v8

    add-long v2, v26, v2

    aput-wide v2, v1, v13

    add-int/lit8 v13, v13, 0x1

    goto :goto_2

    :cond_2
    return-object v1

    :array_0
    .array-data 8
        0x4014000000000000L    # 5.0
        0x4018000000000000L    # 6.0
        0x4028000000000000L    # 12.0
        0x402a000000000000L    # 13.0
        0x4032000000000000L    # 18.0
        0x4032000000000000L    # 18.0
    .end array-data
.end method

.method public static zone(Landroid/content/Context;)Ljava/util/TimeZone;
    .locals 2

    :try_start_0
    const-string v0, "youssef"

    const/4 v1, 0x0

    .line 26
    invoke-virtual {p0, v0, v1}, Landroid/content/Context;->getSharedPreferences(Ljava/lang/String;I)Landroid/content/SharedPreferences;

    move-result-object p0

    const-string v0, "loc_tz"

    const-string v1, ""

    .line 27
    invoke-interface {p0, v0, v1}, Landroid/content/SharedPreferences;->getString(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    move-result-object p0

    if-eqz p0, :cond_0

    .line 28
    invoke-virtual {p0}, Ljava/lang/String;->length()I

    move-result v0

    const/4 v1, 0x2

    if-le v0, v1, :cond_0

    invoke-static {p0}, Ljava/util/TimeZone;->getTimeZone(Ljava/lang/String;)Ljava/util/TimeZone;

    move-result-object p0
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    return-object p0

    .line 30
    :catch_0
    :cond_0
    invoke-static {}, Ljava/util/TimeZone;->getDefault()Ljava/util/TimeZone;

    move-result-object p0

    return-object p0
.end method
