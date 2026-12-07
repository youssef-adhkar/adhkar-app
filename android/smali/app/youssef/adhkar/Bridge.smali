.class public Lapp/youssef/adhkar/Bridge;
.super Ljava/lang/Object;
.source "Bridge.java"


# static fields
.field private static final BOOKDL:Ljava/util/Map;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/Map<",
            "Ljava/lang/String;",
            "[Z>;"
        }
    .end annotation
.end field

.field private static final DL:Ljava/util/concurrent/ConcurrentHashMap;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/concurrent/ConcurrentHashMap<",
            "Ljava/lang/String;",
            "Ljava/lang/Integer;",
            ">;"
        }
    .end annotation
.end field

.field private static final LOC_CODE:I = 0x1267

.field private static dlPool:Ljava/util/concurrent/ExecutorService;


# instance fields
.field private final act:Landroid/app/Activity;

.field private locHandler:Landroid/os/Handler;

.field private prevPlayer:Landroid/media/MediaPlayer;

.field private rec:Landroid/media/MediaRecorder;

.field private recPlayer:Landroid/media/MediaPlayer;

.field private sel:Landroid/hardware/SensorEventListener;

.field private sm:Landroid/hardware/SensorManager;


# direct methods
.method static bridge synthetic -$$Nest$fgetact(Lapp/youssef/adhkar/Bridge;)Landroid/app/Activity;
    .locals 0

    iget-object p0, p0, Lapp/youssef/adhkar/Bridge;->act:Landroid/app/Activity;

    return-object p0
.end method

.method static bridge synthetic -$$Nest$fgetsel(Lapp/youssef/adhkar/Bridge;)Landroid/hardware/SensorEventListener;
    .locals 0

    iget-object p0, p0, Lapp/youssef/adhkar/Bridge;->sel:Landroid/hardware/SensorEventListener;

    return-object p0
.end method

.method static bridge synthetic -$$Nest$fgetsm(Lapp/youssef/adhkar/Bridge;)Landroid/hardware/SensorManager;
    .locals 0

    iget-object p0, p0, Lapp/youssef/adhkar/Bridge;->sm:Landroid/hardware/SensorManager;

    return-object p0
.end method

.method static bridge synthetic -$$Nest$fputsel(Lapp/youssef/adhkar/Bridge;Landroid/hardware/SensorEventListener;)V
    .locals 0

    iput-object p1, p0, Lapp/youssef/adhkar/Bridge;->sel:Landroid/hardware/SensorEventListener;

    return-void
.end method

.method static bridge synthetic -$$Nest$fputsm(Lapp/youssef/adhkar/Bridge;Landroid/hardware/SensorManager;)V
    .locals 0

    iput-object p1, p0, Lapp/youssef/adhkar/Bridge;->sm:Landroid/hardware/SensorManager;

    return-void
.end method

.method static bridge synthetic -$$Nest$maudioDir(Lapp/youssef/adhkar/Bridge;)Ljava/io/File;
    .locals 0

    invoke-direct {p0}, Lapp/youssef/adhkar/Bridge;->audioDir()Ljava/io/File;

    move-result-object p0

    return-object p0
.end method

.method static bridge synthetic -$$Nest$mbookDir(Lapp/youssef/adhkar/Bridge;)Ljava/io/File;
    .locals 0

    invoke-direct {p0}, Lapp/youssef/adhkar/Bridge;->bookDir()Ljava/io/File;

    move-result-object p0

    return-object p0
.end method

.method static bridge synthetic -$$Nest$mbuildSegments(Lapp/youssef/adhkar/Bridge;Ljava/util/ArrayList;Ljava/util/ArrayList;Ljava/util/ArrayList;IILjava/io/File;)V
    .locals 0

    invoke-direct/range {p0 .. p6}, Lapp/youssef/adhkar/Bridge;->buildSegments(Ljava/util/ArrayList;Ljava/util/ArrayList;Ljava/util/ArrayList;IILjava/io/File;)V

    return-void
.end method

.method static bridge synthetic -$$Nest$mcountPages(Lapp/youssef/adhkar/Bridge;Ljava/io/File;)I
    .locals 0

    invoke-direct {p0, p1}, Lapp/youssef/adhkar/Bridge;->countPages(Ljava/io/File;)I

    move-result p0

    return p0
.end method

.method static bridge synthetic -$$Nest$mdeliver(Lapp/youssef/adhkar/Bridge;Landroid/location/Location;)V
    .locals 0

    invoke-direct {p0, p1}, Lapp/youssef/adhkar/Bridge;->deliver(Landroid/location/Location;)V

    return-void
.end method

.method static bridge synthetic -$$Nest$mfetchLocation(Lapp/youssef/adhkar/Bridge;)V
    .locals 0

    invoke-direct {p0}, Lapp/youssef/adhkar/Bridge;->fetchLocation()V

    return-void
.end method

.method static bridge synthetic -$$Nest$misPdf(Lapp/youssef/adhkar/Bridge;Ljava/io/File;)Z
    .locals 0

    invoke-direct {p0, p1}, Lapp/youssef/adhkar/Bridge;->isPdf(Ljava/io/File;)Z

    move-result p0

    return p0
.end method

.method static bridge synthetic -$$Nest$mjs(Lapp/youssef/adhkar/Bridge;Ljava/lang/String;)V
    .locals 0

    invoke-direct {p0, p1}, Lapp/youssef/adhkar/Bridge;->js(Ljava/lang/String;)V

    return-void
.end method

.method static bridge synthetic -$$Nest$mlocCallback(Lapp/youssef/adhkar/Bridge;DDLjava/lang/String;Ljava/lang/String;)V
    .locals 0

    invoke-direct/range {p0 .. p6}, Lapp/youssef/adhkar/Bridge;->locCallback(DDLjava/lang/String;Ljava/lang/String;)V

    return-void
.end method

.method static bridge synthetic -$$Nest$mmuxImageAudio(Lapp/youssef/adhkar/Bridge;[IIILjava/io/File;Ljava/io/File;J)V
    .locals 0

    invoke-direct/range {p0 .. p7}, Lapp/youssef/adhkar/Bridge;->muxImageAudio([IIILjava/io/File;Ljava/io/File;J)V

    return-void
.end method

.method static bridge synthetic -$$Nest$sfgetBOOKDL()Ljava/util/Map;
    .locals 1

    sget-object v0, Lapp/youssef/adhkar/Bridge;->BOOKDL:Ljava/util/Map;

    return-object v0
.end method

.method static bridge synthetic -$$Nest$sfgetDL()Ljava/util/concurrent/ConcurrentHashMap;
    .locals 1

    sget-object v0, Lapp/youssef/adhkar/Bridge;->DL:Ljava/util/concurrent/ConcurrentHashMap;

    return-object v0
.end method

.method static bridge synthetic -$$Nest$smsafeId(Ljava/lang/String;)Ljava/lang/String;
    .locals 0

    invoke-static {p0}, Lapp/youssef/adhkar/Bridge;->safeId(Ljava/lang/String;)Ljava/lang/String;

    move-result-object p0

    return-object p0
.end method

.method static constructor <clinit>()V
    .locals 1

    .line 150
    new-instance v0, Ljava/util/concurrent/ConcurrentHashMap;

    invoke-direct {v0}, Ljava/util/concurrent/ConcurrentHashMap;-><init>()V

    sput-object v0, Lapp/youssef/adhkar/Bridge;->DL:Ljava/util/concurrent/ConcurrentHashMap;

    const/4 v0, 0x2

    .line 151
    invoke-static {v0}, Ljava/util/concurrent/Executors;->newFixedThreadPool(I)Ljava/util/concurrent/ExecutorService;

    move-result-object v0

    sput-object v0, Lapp/youssef/adhkar/Bridge;->dlPool:Ljava/util/concurrent/ExecutorService;

    .line 1518
    new-instance v0, Ljava/util/concurrent/ConcurrentHashMap;

    invoke-direct {v0}, Ljava/util/concurrent/ConcurrentHashMap;-><init>()V

    sput-object v0, Lapp/youssef/adhkar/Bridge;->BOOKDL:Ljava/util/Map;

    return-void
.end method

.method constructor <init>(Landroid/app/Activity;)V
    .locals 0

    .line 38
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    iput-object p1, p0, Lapp/youssef/adhkar/Bridge;->act:Landroid/app/Activity;

    return-void
.end method

.method private audioDir()Ljava/io/File;
    .locals 3

    .line 153
    new-instance v0, Ljava/io/File;

    iget-object v1, p0, Lapp/youssef/adhkar/Bridge;->act:Landroid/app/Activity;

    invoke-virtual {v1}, Landroid/app/Activity;->getFilesDir()Ljava/io/File;

    move-result-object v1

    const-string v2, "audio"

    invoke-direct {v0, v1, v2}, Ljava/io/File;-><init>(Ljava/io/File;Ljava/lang/String;)V

    invoke-virtual {v0}, Ljava/io/File;->exists()Z

    move-result v1

    if-nez v1, :cond_0

    invoke-virtual {v0}, Ljava/io/File;->mkdirs()Z

    :cond_0
    return-object v0
.end method

.method private bookDir()Ljava/io/File;
    .locals 3

    .line 946
    new-instance v0, Ljava/io/File;

    iget-object v1, p0, Lapp/youssef/adhkar/Bridge;->act:Landroid/app/Activity;

    invoke-virtual {v1}, Landroid/app/Activity;->getFilesDir()Ljava/io/File;

    move-result-object v1

    const-string v2, "books"

    invoke-direct {v0, v1, v2}, Ljava/io/File;-><init>(Ljava/io/File;Ljava/lang/String;)V

    .line 947
    invoke-virtual {v0}, Ljava/io/File;->exists()Z

    move-result v1

    if-nez v1, :cond_0

    invoke-virtual {v0}, Ljava/io/File;->mkdirs()Z

    :cond_0
    return-object v0
.end method

.method private buildSegments(Ljava/util/ArrayList;Ljava/util/ArrayList;Ljava/util/ArrayList;IILjava/io/File;)V
    .locals 38
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Ljava/util/ArrayList<",
            "[I>;",
            "Ljava/util/ArrayList<",
            "Ljava/io/File;",
            ">;",
            "Ljava/util/ArrayList<",
            "Ljava/lang/Long;",
            ">;II",
            "Ljava/io/File;",
            ")V"
        }
    .end annotation

    .annotation system Ldalvik/annotation/Throws;
        value = {
            Ljava/lang/Exception;
        }
    .end annotation

    move-object/from16 v0, p3

    move/from16 v1, p4

    move/from16 v2, p5

    .line 1308
    invoke-virtual/range {p1 .. p1}, Ljava/util/ArrayList;->size()I

    move-result v3

    .line 1309
    new-array v4, v3, [J

    const-wide/16 v5, 0x0

    const/4 v8, 0x0

    :goto_0
    if-ge v8, v3, :cond_0

    .line 1311
    aput-wide v5, v4, v8

    invoke-virtual {v0, v8}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    move-result-object v9

    check-cast v9, Ljava/lang/Long;

    invoke-virtual {v9}, Ljava/lang/Long;->longValue()J

    move-result-wide v9

    add-long/2addr v5, v9

    add-int/lit8 v8, v8, 0x1

    goto :goto_0

    :cond_0
    const-wide/16 v8, 0x3e8

    .line 1314
    div-long/2addr v5, v8

    const-wide/16 v10, 0x1

    add-long/2addr v5, v10

    const-wide/16 v10, 0x2

    invoke-static {v10, v11, v5, v6}, Ljava/lang/Math;->max(JJ)J

    move-result-wide v5

    long-to-int v5, v5

    const-string v6, "video/avc"

    .line 1315
    invoke-static {v6, v1, v2}, Landroid/media/MediaFormat;->createVideoFormat(Ljava/lang/String;II)Landroid/media/MediaFormat;

    move-result-object v10

    const-string v11, "color-format"

    const v12, 0x7f420888

    .line 1316
    invoke-virtual {v10, v11, v12}, Landroid/media/MediaFormat;->setInteger(Ljava/lang/String;I)V

    const v11, 0x2625a0

    const-string v12, "bitrate"

    .line 1317
    invoke-virtual {v10, v12, v11}, Landroid/media/MediaFormat;->setInteger(Ljava/lang/String;I)V

    const-string v11, "frame-rate"

    const/4 v13, 0x1

    .line 1318
    invoke-virtual {v10, v11, v13}, Landroid/media/MediaFormat;->setInteger(Ljava/lang/String;I)V

    const-string v11, "i-frame-interval"

    .line 1319
    invoke-virtual {v10, v11, v13}, Landroid/media/MediaFormat;->setInteger(Ljava/lang/String;I)V

    .line 1320
    invoke-static {v6}, Landroid/media/MediaCodec;->createEncoderByType(Ljava/lang/String;)Landroid/media/MediaCodec;

    move-result-object v6

    const/4 v11, 0x0

    .line 1321
    invoke-virtual {v6, v10, v11, v11, v13}, Landroid/media/MediaCodec;->configure(Landroid/media/MediaFormat;Landroid/view/Surface;Landroid/media/MediaCrypto;I)V

    .line 1322
    invoke-virtual {v6}, Landroid/media/MediaCodec;->start()V

    .line 1324
    new-instance v10, Ljava/util/ArrayList;

    invoke-direct {v10}, Ljava/util/ArrayList;-><init>()V

    .line 1325
    new-instance v15, Ljava/util/ArrayList;

    invoke-direct {v15}, Ljava/util/ArrayList;-><init>()V

    .line 1327
    new-instance v14, Landroid/media/MediaCodec$BufferInfo;

    invoke-direct {v14}, Landroid/media/MediaCodec$BufferInfo;-><init>()V

    move-object/from16 v23, v11

    const/4 v11, 0x0

    const/4 v13, 0x0

    const/16 v22, 0x0

    :goto_1
    add-int/lit8 v24, v13, 0x1

    const v7, 0xea60

    const-wide/16 v8, 0x4e20

    if-ge v13, v7, :cond_b

    if-nez v22, :cond_6

    .line 1331
    invoke-virtual {v6, v8, v9}, Landroid/media/MediaCodec;->dequeueInputBuffer(J)I

    move-result v7

    if-ltz v7, :cond_6

    if-ge v11, v5, :cond_5

    int-to-long v8, v11

    const-wide/16 v16, 0x3e8

    mul-long v8, v8, v16

    move/from16 v25, v5

    const/4 v5, 0x0

    const/4 v13, 0x0

    :goto_2
    if-ge v13, v3, :cond_2

    .line 1336
    aget-wide v16, v4, v13

    cmp-long v16, v8, v16

    if-ltz v16, :cond_1

    move v5, v13

    :cond_1
    add-int/lit8 v13, v13, 0x1

    goto :goto_2

    .line 1337
    :cond_2
    invoke-virtual {v6, v7}, Landroid/media/MediaCodec;->getInputImage(I)Landroid/media/Image;

    move-result-object v13

    move-object/from16 v26, v12

    move-object/from16 v12, p1

    if-eqz v13, :cond_3

    .line 1338
    invoke-virtual {v12, v5}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    move-result-object v5

    check-cast v5, [I

    invoke-static {v13, v5, v1, v2}, Lapp/youssef/adhkar/Bridge;->fillYuv(Landroid/media/Image;[III)V

    .line 1340
    :cond_3
    :try_start_0
    invoke-virtual {v6, v7}, Landroid/media/MediaCodec;->getInputBuffer(I)Ljava/nio/ByteBuffer;

    move-result-object v5

    if-eqz v5, :cond_4

    invoke-virtual {v5}, Ljava/nio/ByteBuffer;->capacity()I

    move-result v5
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    goto :goto_3

    :cond_4
    const/4 v5, 0x0

    :goto_3
    move/from16 v17, v5

    goto :goto_4

    :catch_0
    const/16 v17, 0x0

    :goto_4
    const/16 v16, 0x0

    const-wide/16 v18, 0x3e8

    mul-long v8, v8, v18

    const/16 v20, 0x0

    move-object v5, v14

    move-object v14, v6

    move-object v13, v15

    move v15, v7

    move-wide/from16 v18, v8

    .line 1341
    invoke-virtual/range {v14 .. v20}, Landroid/media/MediaCodec;->queueInputBuffer(IIIJI)V

    add-int/lit8 v11, v11, 0x1

    goto :goto_5

    :cond_5
    move/from16 v25, v5

    move-object/from16 v26, v12

    move-object v5, v14

    move-object v13, v15

    move-object/from16 v12, p1

    const/16 v16, 0x0

    const/16 v17, 0x0

    int-to-long v8, v11

    const-wide/32 v14, 0xf4240

    mul-long v18, v8, v14

    const/16 v20, 0x4

    move-object v14, v6

    move v15, v7

    .line 1344
    invoke-virtual/range {v14 .. v20}, Landroid/media/MediaCodec;->queueInputBuffer(IIIJI)V

    const-wide/16 v7, 0x4e20

    const/16 v22, 0x1

    goto :goto_6

    :cond_6
    move/from16 v25, v5

    move-object/from16 v26, v12

    move-object v5, v14

    move-object v13, v15

    move-object/from16 v12, p1

    :goto_5
    const-wide/16 v7, 0x4e20

    .line 1349
    :goto_6
    invoke-virtual {v6, v5, v7, v8}, Landroid/media/MediaCodec;->dequeueOutputBuffer(Landroid/media/MediaCodec$BufferInfo;J)I

    move-result v9

    const/4 v7, -0x2

    if-ne v9, v7, :cond_8

    .line 1351
    invoke-virtual {v6}, Landroid/media/MediaCodec;->getOutputFormat()Landroid/media/MediaFormat;

    move-result-object v7

    move-object/from16 v23, v7

    :cond_7
    move/from16 v20, v11

    goto :goto_8

    :cond_8
    if-ltz v9, :cond_7

    .line 1353
    invoke-virtual {v6, v9}, Landroid/media/MediaCodec;->getOutputBuffer(I)Ljava/nio/ByteBuffer;

    move-result-object v7

    if-eqz v7, :cond_9

    .line 1354
    iget v8, v5, Landroid/media/MediaCodec$BufferInfo;->size:I

    if-lez v8, :cond_9

    .line 1355
    iget v8, v5, Landroid/media/MediaCodec$BufferInfo;->offset:I

    invoke-virtual {v7, v8}, Ljava/nio/ByteBuffer;->position(I)Ljava/nio/Buffer;

    move-result-object v8

    check-cast v8, Ljava/nio/ByteBuffer;

    iget v8, v5, Landroid/media/MediaCodec$BufferInfo;->offset:I

    iget v14, v5, Landroid/media/MediaCodec$BufferInfo;->size:I

    add-int/2addr v8, v14

    invoke-virtual {v7, v8}, Ljava/nio/ByteBuffer;->limit(I)Ljava/nio/Buffer;

    move-result-object v8

    check-cast v8, Ljava/nio/ByteBuffer;

    .line 1356
    iget v8, v5, Landroid/media/MediaCodec$BufferInfo;->size:I

    new-array v15, v8, [B

    invoke-virtual {v7, v15}, Ljava/nio/ByteBuffer;->get([B)Ljava/nio/ByteBuffer;

    .line 1357
    new-instance v7, Landroid/media/MediaCodec$BufferInfo;

    invoke-direct {v7}, Landroid/media/MediaCodec$BufferInfo;-><init>()V

    const/16 v16, 0x0

    .line 1358
    iget-wide v1, v5, Landroid/media/MediaCodec$BufferInfo;->presentationTimeUs:J

    iget v14, v5, Landroid/media/MediaCodec$BufferInfo;->flags:I

    move/from16 v19, v14

    move-object v14, v7

    move/from16 v20, v11

    move-object v11, v15

    move/from16 v15, v16

    move/from16 v16, v8

    move-wide/from16 v17, v1

    invoke-virtual/range {v14 .. v19}, Landroid/media/MediaCodec$BufferInfo;->set(IIJI)V

    .line 1359
    invoke-virtual {v10, v11}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    invoke-virtual {v13, v7}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    goto :goto_7

    :cond_9
    move/from16 v20, v11

    .line 1361
    :goto_7
    iget v1, v5, Landroid/media/MediaCodec$BufferInfo;->flags:I

    const/4 v2, 0x0

    .line 1362
    invoke-virtual {v6, v9, v2}, Landroid/media/MediaCodec;->releaseOutputBuffer(IZ)V

    and-int/lit8 v1, v1, 0x4

    if-eqz v1, :cond_a

    goto :goto_9

    :cond_a
    :goto_8
    move/from16 v1, p4

    move/from16 v2, p5

    move-object v14, v5

    move-object v15, v13

    move/from16 v11, v20

    move/from16 v13, v24

    move/from16 v5, v25

    move-object/from16 v12, v26

    const-wide/16 v8, 0x3e8

    goto/16 :goto_1

    :cond_b
    move-object/from16 v26, v12

    move-object v5, v14

    move-object v13, v15

    .line 1366
    :goto_9
    :try_start_1
    invoke-virtual {v6}, Landroid/media/MediaCodec;->stop()V
    :try_end_1
    .catch Ljava/lang/Exception; {:try_start_1 .. :try_end_1} :catch_1

    .line 1367
    :catch_1
    :try_start_2
    invoke-virtual {v6}, Landroid/media/MediaCodec;->release()V
    :try_end_2
    .catch Ljava/lang/Exception; {:try_start_2 .. :try_end_2} :catch_2

    .line 1369
    :catch_2
    new-instance v1, Ljava/util/ArrayList;

    invoke-direct {v1}, Ljava/util/ArrayList;-><init>()V

    .line 1370
    new-instance v2, Ljava/util/ArrayList;

    invoke-direct {v2}, Ljava/util/ArrayList;-><init>()V

    const/4 v6, 0x0

    const/4 v7, 0x0

    :goto_a
    if-ge v6, v3, :cond_21

    .line 1373
    aget-wide v8, v4, v6

    const-wide/16 v11, 0x3e8

    mul-long/2addr v8, v11

    .line 1374
    invoke-virtual {v0, v6}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    move-result-object v14

    check-cast v14, Ljava/lang/Long;

    invoke-virtual {v14}, Ljava/lang/Long;->longValue()J

    move-result-wide v14

    mul-long/2addr v14, v11

    add-long/2addr v14, v8

    .line 1375
    new-instance v11, Landroid/media/MediaExtractor;

    invoke-direct {v11}, Landroid/media/MediaExtractor;-><init>()V

    move-object/from16 v12, p2

    .line 1376
    invoke-virtual {v12, v6}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    move-result-object v16

    check-cast v16, Ljava/io/File;

    invoke-virtual/range {v16 .. v16}, Ljava/io/File;->getAbsolutePath()Ljava/lang/String;

    move-result-object v0

    invoke-virtual {v11, v0}, Landroid/media/MediaExtractor;->setDataSource(Ljava/lang/String;)V

    move/from16 v16, v3

    const/4 v0, 0x0

    .line 1378
    :goto_b
    invoke-virtual {v11}, Landroid/media/MediaExtractor;->getTrackCount()I

    move-result v3

    move-object/from16 v17, v4

    const-string v4, "mime"

    const/16 v18, -0x1

    if-ge v0, v3, :cond_d

    .line 1379
    invoke-virtual {v11, v0}, Landroid/media/MediaExtractor;->getTrackFormat(I)Landroid/media/MediaFormat;

    move-result-object v3

    .line 1380
    invoke-virtual {v3, v4}, Landroid/media/MediaFormat;->getString(Ljava/lang/String;)Ljava/lang/String;

    move-result-object v3

    if-eqz v3, :cond_c

    const-string v12, "audio/"

    .line 1381
    invoke-virtual {v3, v12}, Ljava/lang/String;->startsWith(Ljava/lang/String;)Z

    move-result v3

    if-eqz v3, :cond_c

    goto :goto_c

    :cond_c
    add-int/lit8 v0, v0, 0x1

    move-object/from16 v12, p2

    move-object/from16 v4, v17

    goto :goto_b

    :cond_d
    move/from16 v0, v18

    :goto_c
    if-gez v0, :cond_e

    .line 1383
    invoke-virtual {v11}, Landroid/media/MediaExtractor;->release()V

    move/from16 v35, v6

    move-object/from16 v19, v10

    move-object/from16 v20, v13

    move-object/from16 v36, v26

    goto/16 :goto_1a

    .line 1384
    :cond_e
    invoke-virtual {v11, v0}, Landroid/media/MediaExtractor;->selectTrack(I)V

    .line 1385
    invoke-virtual {v11, v0}, Landroid/media/MediaExtractor;->getTrackFormat(I)Landroid/media/MediaFormat;

    move-result-object v0

    .line 1386
    invoke-virtual {v0, v4}, Landroid/media/MediaFormat;->getString(Ljava/lang/String;)Ljava/lang/String;

    move-result-object v3

    const-string v4, "sample-rate"

    .line 1387
    invoke-virtual {v0, v4}, Landroid/media/MediaFormat;->containsKey(Ljava/lang/String;)Z

    move-result v12

    if-eqz v12, :cond_f

    invoke-virtual {v0, v4}, Landroid/media/MediaFormat;->getInteger(Ljava/lang/String;)I

    move-result v4

    goto :goto_d

    :cond_f
    const v4, 0xac44

    :goto_d
    const-string v12, "channel-count"

    .line 1388
    invoke-virtual {v0, v12}, Landroid/media/MediaFormat;->containsKey(Ljava/lang/String;)Z

    move-result v19

    move-object/from16 v20, v13

    if-eqz v19, :cond_10

    invoke-virtual {v0, v12}, Landroid/media/MediaFormat;->getInteger(Ljava/lang/String;)I

    move-result v12

    goto :goto_e

    :cond_10
    const/4 v12, 0x2

    .line 1389
    :goto_e
    invoke-static {v3}, Landroid/media/MediaCodec;->createDecoderByType(Ljava/lang/String;)Landroid/media/MediaCodec;

    move-result-object v3

    move-object/from16 v19, v10

    const/4 v10, 0x0

    const/4 v13, 0x0

    .line 1390
    invoke-virtual {v3, v0, v13, v13, v10}, Landroid/media/MediaCodec;->configure(Landroid/media/MediaFormat;Landroid/view/Surface;Landroid/media/MediaCrypto;I)V

    .line 1391
    invoke-virtual {v3}, Landroid/media/MediaCodec;->start()V

    const-string v0, "audio/mp4a-latm"

    .line 1392
    invoke-static {v0, v4, v12}, Landroid/media/MediaFormat;->createAudioFormat(Ljava/lang/String;II)Landroid/media/MediaFormat;

    move-result-object v4

    const-string v10, "aac-profile"

    const/4 v12, 0x2

    .line 1393
    invoke-virtual {v4, v10, v12}, Landroid/media/MediaFormat;->setInteger(Ljava/lang/String;I)V

    const v10, 0x1f400

    move-object/from16 v12, v26

    .line 1394
    invoke-virtual {v4, v12, v10}, Landroid/media/MediaFormat;->setInteger(Ljava/lang/String;I)V

    const-string v10, "max-input-size"

    const/high16 v13, 0x10000

    .line 1395
    invoke-virtual {v4, v10, v13}, Landroid/media/MediaFormat;->setInteger(Ljava/lang/String;I)V

    .line 1396
    invoke-static {v0}, Landroid/media/MediaCodec;->createEncoderByType(Ljava/lang/String;)Landroid/media/MediaCodec;

    move-result-object v0

    const/4 v10, 0x0

    const/4 v13, 0x1

    .line 1397
    invoke-virtual {v0, v4, v10, v10, v13}, Landroid/media/MediaCodec;->configure(Landroid/media/MediaFormat;Landroid/view/Surface;Landroid/media/MediaCrypto;I)V

    .line 1398
    invoke-virtual {v0}, Landroid/media/MediaCodec;->start()V

    const/4 v4, 0x0

    const/4 v10, 0x0

    const/16 v21, 0x0

    const/16 v22, 0x0

    const/16 v24, 0x0

    :goto_f
    if-nez v4, :cond_20

    add-int/lit8 v34, v10, 0x1

    const v13, 0x61a80

    if-ge v10, v13, :cond_20

    move-object v10, v12

    const-wide/16 v12, 0x2710

    move/from16 p4, v4

    if-nez v21, :cond_13

    .line 1403
    invoke-virtual {v3, v12, v13}, Landroid/media/MediaCodec;->dequeueInputBuffer(J)I

    move-result v4

    if-ltz v4, :cond_13

    .line 1405
    invoke-virtual {v3, v4}, Landroid/media/MediaCodec;->getInputBuffer(I)Ljava/nio/ByteBuffer;

    move-result-object v12

    if-nez v12, :cond_11

    move/from16 v30, v18

    goto :goto_10

    :cond_11
    const/4 v13, 0x0

    .line 1406
    invoke-virtual {v11, v12, v13}, Landroid/media/MediaExtractor;->readSampleData(Ljava/nio/ByteBuffer;I)I

    move-result v12

    move/from16 v30, v12

    :goto_10
    if-gez v30, :cond_12

    const/16 v29, 0x0

    const/16 v30, 0x0

    const-wide/16 v31, 0x0

    const/16 v33, 0x4

    move-object/from16 v27, v3

    move/from16 v28, v4

    .line 1407
    invoke-virtual/range {v27 .. v33}, Landroid/media/MediaCodec;->queueInputBuffer(IIIJI)V

    const/16 v21, 0x1

    goto :goto_11

    :cond_12
    const/16 v29, 0x0

    .line 1408
    invoke-virtual {v11}, Landroid/media/MediaExtractor;->getSampleTime()J

    move-result-wide v31

    const/16 v33, 0x0

    move-object/from16 v27, v3

    move/from16 v28, v4

    invoke-virtual/range {v27 .. v33}, Landroid/media/MediaCodec;->queueInputBuffer(IIIJI)V

    invoke-virtual {v11}, Landroid/media/MediaExtractor;->advance()Z

    :cond_13
    :goto_11
    if-nez v22, :cond_1a

    const-wide/16 v12, 0x2710

    .line 1412
    invoke-virtual {v3, v5, v12, v13}, Landroid/media/MediaCodec;->dequeueOutputBuffer(Landroid/media/MediaCodec$BufferInfo;J)I

    move-result v4

    if-ltz v4, :cond_18

    .line 1414
    iget v12, v5, Landroid/media/MediaCodec$BufferInfo;->flags:I

    .line 1415
    invoke-virtual {v3, v4}, Landroid/media/MediaCodec;->getOutputBuffer(I)Ljava/nio/ByteBuffer;

    move-result-object v13

    if-eqz v13, :cond_17

    move-object/from16 p5, v7

    .line 1416
    iget v7, v5, Landroid/media/MediaCodec$BufferInfo;->size:I

    if-lez v7, :cond_16

    move/from16 v35, v6

    iget-wide v6, v5, Landroid/media/MediaCodec$BufferInfo;->presentationTimeUs:J

    add-long/2addr v6, v8

    cmp-long v6, v6, v14

    if-gtz v6, :cond_15

    move-object/from16 v36, v10

    const-wide/16 v6, 0x4e20

    .line 1417
    invoke-virtual {v0, v6, v7}, Landroid/media/MediaCodec;->dequeueInputBuffer(J)I

    move-result v10

    if-ltz v10, :cond_14

    .line 1419
    invoke-virtual {v0, v10}, Landroid/media/MediaCodec;->getInputBuffer(I)Ljava/nio/ByteBuffer;

    move-result-object v6

    if-eqz v6, :cond_14

    .line 1421
    invoke-virtual {v6}, Ljava/nio/ByteBuffer;->clear()Ljava/nio/Buffer;

    move-result-object v7

    check-cast v7, Ljava/nio/ByteBuffer;

    .line 1422
    iget v7, v5, Landroid/media/MediaCodec$BufferInfo;->offset:I

    invoke-virtual {v13, v7}, Ljava/nio/ByteBuffer;->position(I)Ljava/nio/Buffer;

    move-result-object v7

    check-cast v7, Ljava/nio/ByteBuffer;

    iget v7, v5, Landroid/media/MediaCodec$BufferInfo;->offset:I

    move-object/from16 v37, v11

    iget v11, v5, Landroid/media/MediaCodec$BufferInfo;->size:I

    add-int/2addr v7, v11

    invoke-virtual {v13, v7}, Ljava/nio/ByteBuffer;->limit(I)Ljava/nio/Buffer;

    move-result-object v7

    check-cast v7, Ljava/nio/ByteBuffer;

    .line 1423
    invoke-virtual {v6, v13}, Ljava/nio/ByteBuffer;->put(Ljava/nio/ByteBuffer;)Ljava/nio/ByteBuffer;

    const/4 v7, 0x0

    .line 1424
    invoke-virtual {v6, v7}, Ljava/nio/ByteBuffer;->position(I)Ljava/nio/Buffer;

    move-result-object v11

    check-cast v11, Ljava/nio/ByteBuffer;

    iget v7, v5, Landroid/media/MediaCodec$BufferInfo;->size:I

    invoke-virtual {v6, v7}, Ljava/nio/ByteBuffer;->limit(I)Ljava/nio/Buffer;

    move-result-object v6

    check-cast v6, Ljava/nio/ByteBuffer;

    const/16 v27, 0x0

    .line 1425
    iget v6, v5, Landroid/media/MediaCodec$BufferInfo;->size:I

    move-object v11, v1

    move-object v13, v2

    iget-wide v1, v5, Landroid/media/MediaCodec$BufferInfo;->presentationTimeUs:J

    add-long v29, v8, v1

    const/16 v31, 0x0

    move-object/from16 v25, v0

    move/from16 v26, v10

    move/from16 v28, v6

    invoke-virtual/range {v25 .. v31}, Landroid/media/MediaCodec;->queueInputBuffer(IIIJI)V

    goto :goto_14

    :cond_14
    move-object v13, v2

    goto :goto_13

    :cond_15
    move-object v13, v2

    goto :goto_12

    :cond_16
    move-object v13, v2

    move/from16 v35, v6

    goto :goto_12

    :cond_17
    move-object v13, v2

    move/from16 v35, v6

    move-object/from16 p5, v7

    :goto_12
    move-object/from16 v36, v10

    :goto_13
    move-object/from16 v37, v11

    move-object v11, v1

    :goto_14
    const/4 v1, 0x0

    .line 1429
    invoke-virtual {v3, v4, v1}, Landroid/media/MediaCodec;->releaseOutputBuffer(IZ)V

    and-int/lit8 v1, v12, 0x4

    if-eqz v1, :cond_19

    const/16 v22, 0x1

    goto :goto_15

    :cond_18
    move-object v13, v2

    move/from16 v35, v6

    move-object/from16 p5, v7

    move-object/from16 v36, v10

    move-object/from16 v37, v11

    move-object v11, v1

    :cond_19
    :goto_15
    const-wide/16 v1, 0x4e20

    goto :goto_16

    :cond_1a
    move-object v13, v2

    move/from16 v35, v6

    move-object/from16 p5, v7

    move-object/from16 v36, v10

    move-object/from16 v37, v11

    move-object v11, v1

    const-wide/16 v1, 0x4e20

    if-nez v24, :cond_1b

    .line 1433
    invoke-virtual {v0, v1, v2}, Landroid/media/MediaCodec;->dequeueInputBuffer(J)I

    move-result v28

    if-ltz v28, :cond_1b

    const/16 v29, 0x0

    const/16 v30, 0x0

    const/16 v33, 0x4

    move-object/from16 v27, v0

    move-wide/from16 v31, v14

    .line 1434
    invoke-virtual/range {v27 .. v33}, Landroid/media/MediaCodec;->queueInputBuffer(IIIJI)V

    const-wide/16 v6, 0x2710

    const/16 v24, 0x1

    goto :goto_17

    :cond_1b
    :goto_16
    const-wide/16 v6, 0x2710

    .line 1436
    :goto_17
    invoke-virtual {v0, v5, v6, v7}, Landroid/media/MediaCodec;->dequeueOutputBuffer(Landroid/media/MediaCodec$BufferInfo;J)I

    move-result v4

    const/4 v6, -0x2

    if-ne v4, v6, :cond_1c

    .line 1438
    invoke-virtual {v0}, Landroid/media/MediaCodec;->getOutputFormat()Landroid/media/MediaFormat;

    move-result-object v4

    move-object v7, v4

    move-object v1, v11

    move-object v2, v13

    move/from16 v4, p4

    goto/16 :goto_19

    :cond_1c
    if-ltz v4, :cond_1e

    .line 1440
    invoke-virtual {v0, v4}, Landroid/media/MediaCodec;->getOutputBuffer(I)Ljava/nio/ByteBuffer;

    move-result-object v7

    if-eqz v7, :cond_1d

    .line 1441
    iget v10, v5, Landroid/media/MediaCodec$BufferInfo;->size:I

    if-lez v10, :cond_1d

    iget-wide v1, v5, Landroid/media/MediaCodec$BufferInfo;->presentationTimeUs:J

    add-long/2addr v1, v8

    const-wide/32 v25, 0x9c40

    add-long v25, v14, v25

    cmp-long v1, v1, v25

    if-gtz v1, :cond_1d

    .line 1442
    iget v1, v5, Landroid/media/MediaCodec$BufferInfo;->offset:I

    invoke-virtual {v7, v1}, Ljava/nio/ByteBuffer;->position(I)Ljava/nio/Buffer;

    move-result-object v1

    check-cast v1, Ljava/nio/ByteBuffer;

    iget v1, v5, Landroid/media/MediaCodec$BufferInfo;->offset:I

    iget v2, v5, Landroid/media/MediaCodec$BufferInfo;->size:I

    add-int/2addr v1, v2

    invoke-virtual {v7, v1}, Ljava/nio/ByteBuffer;->limit(I)Ljava/nio/Buffer;

    move-result-object v1

    check-cast v1, Ljava/nio/ByteBuffer;

    .line 1443
    iget v1, v5, Landroid/media/MediaCodec$BufferInfo;->size:I

    new-array v2, v1, [B

    invoke-virtual {v7, v2}, Ljava/nio/ByteBuffer;->get([B)Ljava/nio/ByteBuffer;

    .line 1444
    new-instance v7, Landroid/media/MediaCodec$BufferInfo;

    invoke-direct {v7}, Landroid/media/MediaCodec$BufferInfo;-><init>()V

    const/16 v26, 0x0

    move-object v10, v7

    .line 1445
    iget-wide v6, v5, Landroid/media/MediaCodec$BufferInfo;->presentationTimeUs:J

    add-long v28, v8, v6

    iget v6, v5, Landroid/media/MediaCodec$BufferInfo;->flags:I

    move-object/from16 v25, v10

    move/from16 v27, v1

    move/from16 v30, v6

    invoke-virtual/range {v25 .. v30}, Landroid/media/MediaCodec$BufferInfo;->set(IIJI)V

    move-object v1, v11

    .line 1446
    invoke-virtual {v1, v2}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    move-object v6, v10

    move-object v2, v13

    invoke-virtual {v2, v6}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    goto :goto_18

    :cond_1d
    move-object v1, v11

    move-object v2, v13

    .line 1448
    :goto_18
    iget v6, v5, Landroid/media/MediaCodec$BufferInfo;->flags:I

    const/4 v7, 0x0

    .line 1449
    invoke-virtual {v0, v4, v7}, Landroid/media/MediaCodec;->releaseOutputBuffer(IZ)V

    and-int/lit8 v4, v6, 0x4

    if-eqz v4, :cond_1f

    move-object/from16 v7, p5

    const/4 v4, 0x1

    goto :goto_19

    :cond_1e
    move-object v1, v11

    move-object v2, v13

    :cond_1f
    move/from16 v4, p4

    move-object/from16 v7, p5

    :goto_19
    move/from16 v10, v34

    move/from16 v6, v35

    move-object/from16 v12, v36

    move-object/from16 v11, v37

    const/4 v13, 0x1

    goto/16 :goto_f

    :cond_20
    move/from16 v35, v6

    move-object/from16 p5, v7

    move-object/from16 v37, v11

    move-object/from16 v36, v12

    .line 1453
    :try_start_3
    invoke-virtual {v3}, Landroid/media/MediaCodec;->stop()V
    :try_end_3
    .catch Ljava/lang/Exception; {:try_start_3 .. :try_end_3} :catch_3

    .line 1454
    :catch_3
    :try_start_4
    invoke-virtual {v3}, Landroid/media/MediaCodec;->release()V
    :try_end_4
    .catch Ljava/lang/Exception; {:try_start_4 .. :try_end_4} :catch_4

    .line 1455
    :catch_4
    :try_start_5
    invoke-virtual {v0}, Landroid/media/MediaCodec;->stop()V
    :try_end_5
    .catch Ljava/lang/Exception; {:try_start_5 .. :try_end_5} :catch_5

    .line 1456
    :catch_5
    :try_start_6
    invoke-virtual {v0}, Landroid/media/MediaCodec;->release()V
    :try_end_6
    .catch Ljava/lang/Exception; {:try_start_6 .. :try_end_6} :catch_6

    .line 1457
    :catch_6
    :try_start_7
    invoke-virtual/range {v37 .. v37}, Landroid/media/MediaExtractor;->release()V
    :try_end_7
    .catch Ljava/lang/Exception; {:try_start_7 .. :try_end_7} :catch_7

    :catch_7
    move-object/from16 v7, p5

    :goto_1a
    add-int/lit8 v6, v35, 0x1

    move-object/from16 v0, p3

    move/from16 v3, v16

    move-object/from16 v4, v17

    move-object/from16 v10, v19

    move-object/from16 v13, v20

    move-object/from16 v26, v36

    goto/16 :goto_a

    :cond_21
    move-object/from16 v19, v10

    move-object/from16 v20, v13

    move-object/from16 v11, v23

    if-eqz v11, :cond_28

    if-eqz v7, :cond_27

    .line 1462
    invoke-virtual/range {v19 .. v19}, Ljava/util/ArrayList;->isEmpty()Z

    move-result v0

    if-nez v0, :cond_26

    .line 1463
    invoke-virtual {v1}, Ljava/util/ArrayList;->isEmpty()Z

    move-result v0

    if-nez v0, :cond_25

    .line 1464
    invoke-virtual/range {p6 .. p6}, Ljava/io/File;->exists()Z

    move-result v0

    if-eqz v0, :cond_22

    invoke-virtual/range {p6 .. p6}, Ljava/io/File;->delete()Z

    .line 1465
    :cond_22
    new-instance v0, Landroid/media/MediaMuxer;

    invoke-virtual/range {p6 .. p6}, Ljava/io/File;->getAbsolutePath()Ljava/lang/String;

    move-result-object v3

    const/4 v4, 0x0

    invoke-direct {v0, v3, v4}, Landroid/media/MediaMuxer;-><init>(Ljava/lang/String;I)V

    .line 1466
    invoke-virtual {v0, v11}, Landroid/media/MediaMuxer;->addTrack(Landroid/media/MediaFormat;)I

    move-result v3

    .line 1467
    invoke-virtual {v0, v7}, Landroid/media/MediaMuxer;->addTrack(Landroid/media/MediaFormat;)I

    move-result v5

    .line 1468
    invoke-virtual {v0}, Landroid/media/MediaMuxer;->start()V

    move v6, v4

    .line 1469
    :goto_1b
    invoke-virtual/range {v19 .. v19}, Ljava/util/ArrayList;->size()I

    move-result v7

    if-ge v6, v7, :cond_23

    move-object/from16 v7, v19

    invoke-virtual {v7, v6}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    move-result-object v8

    check-cast v8, [B

    invoke-static {v8}, Ljava/nio/ByteBuffer;->wrap([B)Ljava/nio/ByteBuffer;

    move-result-object v8

    move-object/from16 v9, v20

    invoke-virtual {v9, v6}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    move-result-object v10

    check-cast v10, Landroid/media/MediaCodec$BufferInfo;

    invoke-virtual {v0, v3, v8, v10}, Landroid/media/MediaMuxer;->writeSampleData(ILjava/nio/ByteBuffer;Landroid/media/MediaCodec$BufferInfo;)V

    add-int/lit8 v6, v6, 0x1

    goto :goto_1b

    :cond_23
    move v7, v4

    .line 1470
    :goto_1c
    invoke-virtual {v1}, Ljava/util/ArrayList;->size()I

    move-result v3

    if-ge v7, v3, :cond_24

    invoke-virtual {v1, v7}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    move-result-object v3

    check-cast v3, [B

    invoke-static {v3}, Ljava/nio/ByteBuffer;->wrap([B)Ljava/nio/ByteBuffer;

    move-result-object v3

    invoke-virtual {v2, v7}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    move-result-object v4

    check-cast v4, Landroid/media/MediaCodec$BufferInfo;

    invoke-virtual {v0, v5, v3, v4}, Landroid/media/MediaMuxer;->writeSampleData(ILjava/nio/ByteBuffer;Landroid/media/MediaCodec$BufferInfo;)V

    add-int/lit8 v7, v7, 0x1

    goto :goto_1c

    .line 1471
    :cond_24
    :try_start_8
    invoke-virtual {v0}, Landroid/media/MediaMuxer;->stop()V
    :try_end_8
    .catch Ljava/lang/Exception; {:try_start_8 .. :try_end_8} :catch_8

    .line 1472
    :catch_8
    :try_start_9
    invoke-virtual {v0}, Landroid/media/MediaMuxer;->release()V
    :try_end_9
    .catch Ljava/lang/Exception; {:try_start_9 .. :try_end_9} :catch_9

    :catch_9
    return-void

    .line 1463
    :cond_25
    new-instance v0, Ljava/lang/Exception;

    const-string v1, "noadata"

    invoke-direct {v0, v1}, Ljava/lang/Exception;-><init>(Ljava/lang/String;)V

    throw v0

    .line 1462
    :cond_26
    new-instance v0, Ljava/lang/Exception;

    const-string v1, "novdata"

    invoke-direct {v0, v1}, Ljava/lang/Exception;-><init>(Ljava/lang/String;)V

    throw v0

    .line 1461
    :cond_27
    new-instance v0, Ljava/lang/Exception;

    const-string v1, "noaout"

    invoke-direct {v0, v1}, Ljava/lang/Exception;-><init>(Ljava/lang/String;)V

    throw v0

    .line 1460
    :cond_28
    new-instance v0, Ljava/lang/Exception;

    const-string v1, "novout"

    invoke-direct {v0, v1}, Ljava/lang/Exception;-><init>(Ljava/lang/String;)V

    throw v0
.end method

.method private countPages(Ljava/io/File;)I
    .locals 3

    const/4 v0, 0x0

    if-eqz p1, :cond_3

    .line 1488
    invoke-virtual {p1}, Ljava/io/File;->exists()Z

    move-result v1

    if-nez v1, :cond_0

    goto :goto_1

    :cond_0
    const/high16 v1, 0x10000000

    const/4 v2, 0x0

    .line 1492
    :try_start_0
    invoke-static {p1, v1}, Landroid/os/ParcelFileDescriptor;->open(Ljava/io/File;I)Landroid/os/ParcelFileDescriptor;

    move-result-object p1
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_3

    .line 1493
    :try_start_1
    new-instance v1, Landroid/graphics/pdf/PdfRenderer;

    invoke-direct {v1, p1}, Landroid/graphics/pdf/PdfRenderer;-><init>(Landroid/os/ParcelFileDescriptor;)V
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_4

    .line 1494
    :try_start_2
    invoke-virtual {v1}, Landroid/graphics/pdf/PdfRenderer;->getPageCount()I

    move-result v0
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_2

    .line 1497
    :try_start_3
    invoke-virtual {v1}, Landroid/graphics/pdf/PdfRenderer;->close()V
    :try_end_3
    .catchall {:try_start_3 .. :try_end_3} :catchall_0

    :catchall_0
    if-eqz p1, :cond_1

    .line 1498
    :try_start_4
    invoke-virtual {p1}, Landroid/os/ParcelFileDescriptor;->close()V
    :try_end_4
    .catchall {:try_start_4 .. :try_end_4} :catchall_1

    :catchall_1
    :cond_1
    return v0

    :catchall_2
    move-object v2, v1

    goto :goto_0

    :catchall_3
    move-object p1, v2

    :catchall_4
    :goto_0
    if-eqz v2, :cond_2

    .line 1497
    :try_start_5
    invoke-virtual {v2}, Landroid/graphics/pdf/PdfRenderer;->close()V
    :try_end_5
    .catchall {:try_start_5 .. :try_end_5} :catchall_5

    :catchall_5
    :cond_2
    if-eqz p1, :cond_3

    .line 1498
    :try_start_6
    invoke-virtual {p1}, Landroid/os/ParcelFileDescriptor;->close()V
    :try_end_6
    .catchall {:try_start_6 .. :try_end_6} :catchall_6

    :catchall_6
    :cond_3
    :goto_1
    return v0
.end method

.method private deliver(Landroid/location/Location;)V
    .locals 14

    const-string v0, ""

    if-nez p1, :cond_0

    const-wide/16 v2, 0x0

    const-wide/16 v4, 0x0

    const-string v6, ""

    const-string v7, "none"

    move-object v1, p0

    .line 753
    invoke-direct/range {v1 .. v7}, Lapp/youssef/adhkar/Bridge;->locCallback(DDLjava/lang/String;Ljava/lang/String;)V

    return-void

    .line 756
    :cond_0
    :try_start_0
    new-instance v8, Landroid/location/Geocoder;

    iget-object v1, p0, Lapp/youssef/adhkar/Bridge;->act:Landroid/app/Activity;

    new-instance v2, Ljava/util/Locale;

    const-string v3, "ar"

    invoke-direct {v2, v3}, Ljava/util/Locale;-><init>(Ljava/lang/String;)V

    invoke-direct {v8, v1, v2}, Landroid/location/Geocoder;-><init>(Landroid/content/Context;Ljava/util/Locale;)V

    .line 757
    invoke-virtual {p1}, Landroid/location/Location;->getLatitude()D

    move-result-wide v9

    invoke-virtual {p1}, Landroid/location/Location;->getLongitude()D

    move-result-wide v11

    const/4 v13, 0x1

    invoke-virtual/range {v8 .. v13}, Landroid/location/Geocoder;->getFromLocation(DDI)Ljava/util/List;

    move-result-object v1

    if-eqz v1, :cond_4

    .line 758
    invoke-interface {v1}, Ljava/util/List;->isEmpty()Z

    move-result v2

    if-nez v2, :cond_4

    const/4 v2, 0x0

    .line 759
    invoke-interface {v1, v2}, Ljava/util/List;->get(I)Ljava/lang/Object;

    move-result-object v1

    check-cast v1, Landroid/location/Address;

    .line 760
    invoke-virtual {v1}, Landroid/location/Address;->getLocality()Ljava/lang/String;

    move-result-object v2
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    if-eqz v2, :cond_1

    .line 761
    :try_start_1
    invoke-virtual {v2}, Ljava/lang/String;->length()I

    move-result v3

    if-nez v3, :cond_2

    :cond_1
    invoke-virtual {v1}, Landroid/location/Address;->getSubAdminArea()Ljava/lang/String;

    move-result-object v2

    :cond_2
    if-eqz v2, :cond_3

    .line 762
    invoke-virtual {v2}, Ljava/lang/String;->length()I

    move-result v3

    if-nez v3, :cond_5

    :cond_3
    invoke-virtual {v1}, Landroid/location/Address;->getAdminArea()Ljava/lang/String;

    move-result-object v2
    :try_end_1
    .catch Ljava/lang/Exception; {:try_start_1 .. :try_end_1} :catch_1

    goto :goto_0

    :catch_0
    :cond_4
    move-object v2, v0

    :catch_1
    :cond_5
    :goto_0
    if-nez v2, :cond_6

    move-object v8, v0

    goto :goto_1

    :cond_6
    move-object v8, v2

    .line 766
    :goto_1
    invoke-virtual {p1}, Landroid/location/Location;->getLatitude()D

    move-result-wide v4

    invoke-virtual {p1}, Landroid/location/Location;->getLongitude()D

    move-result-wide v6

    const/4 v9, 0x0

    move-object v3, p0

    invoke-direct/range {v3 .. v9}, Lapp/youssef/adhkar/Bridge;->locCallback(DDLjava/lang/String;Ljava/lang/String;)V

    return-void
.end method

.method private fetchLocation()V
    .locals 16

    move-object/from16 v7, p0

    const-string v6, "gps"

    const-string v8, "network"

    .line 713
    :try_start_0
    iget-object v0, v7, Lapp/youssef/adhkar/Bridge;->act:Landroid/app/Activity;

    const-string v1, "location"

    invoke-virtual {v0, v1}, Landroid/app/Activity;->getSystemService(Ljava/lang/String;)Ljava/lang/Object;

    move-result-object v0

    move-object v9, v0

    check-cast v9, Landroid/location/LocationManager;

    const/4 v10, 0x1

    .line 715
    invoke-virtual {v9, v10}, Landroid/location/LocationManager;->getProviders(Z)Ljava/util/List;

    move-result-object v0

    invoke-interface {v0}, Ljava/util/List;->iterator()Ljava/util/Iterator;

    move-result-object v0

    const/4 v12, 0x0

    :cond_0
    :goto_0
    invoke-interface {v0}, Ljava/util/Iterator;->hasNext()Z

    move-result v1

    if-eqz v1, :cond_2

    invoke-interface {v0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    move-result-object v1

    check-cast v1, Ljava/lang/String;

    .line 716
    invoke-virtual {v9, v1}, Landroid/location/LocationManager;->getLastKnownLocation(Ljava/lang/String;)Landroid/location/Location;

    move-result-object v1

    if-eqz v1, :cond_0

    if-eqz v12, :cond_1

    .line 717
    invoke-virtual {v1}, Landroid/location/Location;->getTime()J

    move-result-wide v2

    invoke-virtual {v12}, Landroid/location/Location;->getTime()J

    move-result-wide v4

    cmp-long v2, v2, v4

    if-lez v2, :cond_0

    :cond_1
    move-object v12, v1

    goto :goto_0

    :cond_2
    new-array v13, v10, [Z

    const/4 v14, 0x0

    aput-boolean v14, v13, v14

    .line 721
    new-instance v15, Lapp/youssef/adhkar/Bridge$17;

    invoke-direct {v15, v7, v13, v9}, Lapp/youssef/adhkar/Bridge$17;-><init>(Lapp/youssef/adhkar/Bridge;[ZLandroid/location/LocationManager;)V

    .line 733
    new-instance v5, Landroid/os/Handler;

    invoke-static {}, Landroid/os/Looper;->getMainLooper()Landroid/os/Looper;

    move-result-object v0

    invoke-direct {v5, v0}, Landroid/os/Handler;-><init>(Landroid/os/Looper;)V

    iput-object v5, v7, Lapp/youssef/adhkar/Bridge;->locHandler:Landroid/os/Handler;

    .line 734
    new-instance v4, Lapp/youssef/adhkar/Bridge$18;

    move-object v0, v4

    move-object/from16 v1, p0

    move-object v2, v13

    move-object v3, v9

    move-object v11, v4

    move-object v4, v15

    move-object v10, v5

    move-object v5, v12

    invoke-direct/range {v0 .. v5}, Lapp/youssef/adhkar/Bridge$18;-><init>(Lapp/youssef/adhkar/Bridge;[ZLandroid/location/LocationManager;Landroid/location/LocationListener;Landroid/location/Location;)V

    const-wide/16 v0, 0x2328

    invoke-virtual {v10, v11, v0, v1}, Landroid/os/Handler;->postDelayed(Ljava/lang/Runnable;J)Z

    .line 742
    invoke-virtual {v9, v8}, Landroid/location/LocationManager;->isProviderEnabled(Ljava/lang/String;)Z

    move-result v0

    if-eqz v0, :cond_3

    move-object v6, v8

    goto :goto_1

    .line 743
    :cond_3
    invoke-virtual {v9, v6}, Landroid/location/LocationManager;->isProviderEnabled(Ljava/lang/String;)Z

    move-result v0

    if-eqz v0, :cond_4

    goto :goto_1

    :cond_4
    const/4 v6, 0x0

    :goto_1
    if-eqz v6, :cond_5

    .line 744
    invoke-static {}, Landroid/os/Looper;->getMainLooper()Landroid/os/Looper;

    move-result-object v0

    invoke-virtual {v9, v6, v15, v0}, Landroid/location/LocationManager;->requestSingleUpdate(Ljava/lang/String;Landroid/location/LocationListener;Landroid/os/Looper;)V

    goto :goto_2

    :cond_5
    if-eqz v12, :cond_6

    const/4 v0, 0x1

    aput-boolean v0, v13, v14

    .line 745
    invoke-direct {v7, v12}, Lapp/youssef/adhkar/Bridge;->deliver(Landroid/location/Location;)V

    goto :goto_2

    :cond_6
    const/4 v0, 0x1

    aput-boolean v0, v13, v14

    const-wide/16 v1, 0x0

    const-wide/16 v3, 0x0

    const-string v5, ""

    const-string v6, "none"

    move-object/from16 v0, p0

    .line 746
    invoke-direct/range {v0 .. v6}, Lapp/youssef/adhkar/Bridge;->locCallback(DDLjava/lang/String;Ljava/lang/String;)V
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    goto :goto_2

    :catch_0
    const-wide/16 v1, 0x0

    const-wide/16 v3, 0x0

    const-string v5, ""

    const-string v6, "err"

    move-object/from16 v0, p0

    .line 748
    invoke-direct/range {v0 .. v6}, Lapp/youssef/adhkar/Bridge;->locCallback(DDLjava/lang/String;Ljava/lang/String;)V

    :goto_2
    return-void
.end method

.method private static fillYuv(Landroid/media/Image;[III)V
    .locals 20

    move/from16 v0, p2

    .line 1026
    invoke-virtual/range {p0 .. p0}, Landroid/media/Image;->getPlanes()[Landroid/media/Image$Plane;

    move-result-object v1

    const/4 v2, 0x0

    .line 1027
    aget-object v3, v1, v2

    invoke-virtual {v3}, Landroid/media/Image$Plane;->getBuffer()Ljava/nio/ByteBuffer;

    move-result-object v3

    const/4 v4, 0x1

    aget-object v5, v1, v4

    invoke-virtual {v5}, Landroid/media/Image$Plane;->getBuffer()Ljava/nio/ByteBuffer;

    move-result-object v5

    const/4 v6, 0x2

    aget-object v7, v1, v6

    invoke-virtual {v7}, Landroid/media/Image$Plane;->getBuffer()Ljava/nio/ByteBuffer;

    move-result-object v7

    .line 1028
    aget-object v8, v1, v2

    invoke-virtual {v8}, Landroid/media/Image$Plane;->getRowStride()I

    move-result v8

    aget-object v9, v1, v2

    invoke-virtual {v9}, Landroid/media/Image$Plane;->getPixelStride()I

    move-result v9

    .line 1029
    aget-object v10, v1, v4

    invoke-virtual {v10}, Landroid/media/Image$Plane;->getRowStride()I

    move-result v10

    aget-object v4, v1, v4

    invoke-virtual {v4}, Landroid/media/Image$Plane;->getPixelStride()I

    move-result v4

    .line 1030
    aget-object v11, v1, v6

    invoke-virtual {v11}, Landroid/media/Image$Plane;->getRowStride()I

    move-result v11

    aget-object v1, v1, v6

    invoke-virtual {v1}, Landroid/media/Image$Plane;->getPixelStride()I

    move-result v1

    move/from16 v6, p3

    move v12, v2

    :goto_0
    if-ge v12, v6, :cond_8

    mul-int v13, v12, v8

    shr-int/lit8 v14, v12, 0x1

    mul-int v15, v14, v10

    mul-int/2addr v14, v11

    mul-int v16, v12, v0

    :goto_1
    if-ge v2, v0, :cond_7

    add-int v17, v16, v2

    .line 1034
    aget v0, p1, v17

    shr-int/lit8 v6, v0, 0x10

    move/from16 v17, v8

    const/16 v8, 0xff

    and-int/2addr v6, v8

    move/from16 v18, v10

    shr-int/lit8 v10, v0, 0x8

    and-int/2addr v10, v8

    and-int/2addr v0, v8

    mul-int/lit8 v19, v6, 0x42

    mul-int/lit16 v8, v10, 0x81

    add-int v19, v19, v8

    mul-int/lit8 v8, v0, 0x19

    add-int v8, v19, v8

    add-int/lit16 v8, v8, 0x80

    shr-int/lit8 v8, v8, 0x8

    add-int/lit8 v8, v8, 0x10

    move/from16 v19, v11

    if-gez v8, :cond_0

    const/4 v8, 0x0

    :cond_0
    const/16 v11, 0xff

    if-le v8, v11, :cond_1

    const/16 v8, 0xff

    :cond_1
    mul-int v11, v2, v9

    add-int/2addr v11, v13

    int-to-byte v8, v8

    .line 1038
    invoke-virtual {v3, v11, v8}, Ljava/nio/ByteBuffer;->put(IB)Ljava/nio/ByteBuffer;

    and-int/lit8 v8, v12, 0x1

    if-nez v8, :cond_6

    and-int/lit8 v8, v2, 0x1

    if-nez v8, :cond_6

    mul-int/lit8 v8, v6, -0x26

    mul-int/lit8 v11, v10, 0x4a

    sub-int/2addr v8, v11

    mul-int/lit8 v11, v0, 0x70

    add-int/2addr v8, v11

    add-int/lit16 v8, v8, 0x80

    shr-int/lit8 v8, v8, 0x8

    add-int/lit16 v8, v8, 0x80

    mul-int/lit8 v6, v6, 0x70

    mul-int/lit8 v10, v10, 0x5e

    sub-int/2addr v6, v10

    mul-int/lit8 v0, v0, 0x12

    sub-int/2addr v6, v0

    add-int/lit16 v6, v6, 0x80

    shr-int/lit8 v0, v6, 0x8

    add-int/lit16 v0, v0, 0x80

    if-gez v8, :cond_2

    const/16 v6, 0xff

    const/4 v11, 0x0

    goto :goto_2

    :cond_2
    move v11, v8

    const/16 v6, 0xff

    :goto_2
    if-le v11, v6, :cond_3

    move v11, v6

    :cond_3
    if-gez v0, :cond_4

    const/4 v0, 0x0

    :cond_4
    if-le v0, v6, :cond_5

    move v8, v6

    goto :goto_3

    :cond_5
    move v8, v0

    :goto_3
    shr-int/lit8 v0, v2, 0x1

    mul-int v6, v0, v4

    add-int/2addr v6, v15

    int-to-byte v10, v11

    .line 1044
    invoke-virtual {v5, v6, v10}, Ljava/nio/ByteBuffer;->put(IB)Ljava/nio/ByteBuffer;

    mul-int/2addr v0, v1

    add-int/2addr v0, v14

    int-to-byte v6, v8

    .line 1045
    invoke-virtual {v7, v0, v6}, Ljava/nio/ByteBuffer;->put(IB)Ljava/nio/ByteBuffer;

    :cond_6
    add-int/lit8 v2, v2, 0x1

    move/from16 v0, p2

    move/from16 v6, p3

    move/from16 v8, v17

    move/from16 v10, v18

    move/from16 v11, v19

    goto/16 :goto_1

    :cond_7
    move/from16 v17, v8

    move/from16 v18, v10

    move/from16 v19, v11

    add-int/lit8 v12, v12, 0x1

    move/from16 v0, p2

    move/from16 v6, p3

    const/4 v2, 0x0

    goto/16 :goto_0

    :cond_8
    return-void
.end method

.method private isPdf(Ljava/io/File;)Z
    .locals 5

    const/4 v0, 0x0

    const/4 v1, 0x0

    .line 1529
    :try_start_0
    new-instance v2, Ljava/io/FileInputStream;

    invoke-direct {v2, p1}, Ljava/io/FileInputStream;-><init>(Ljava/io/File;)V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_2

    const/4 p1, 0x4

    :try_start_1
    new-array v1, p1, [B

    .line 1531
    invoke-virtual {v2, v1}, Ljava/io/FileInputStream;->read([B)I

    move-result v3

    if-ne v3, p1, :cond_0

    aget-byte p1, v1, v0

    const/16 v3, 0x25

    if-ne p1, v3, :cond_0

    const/4 p1, 0x1

    aget-byte v3, v1, p1

    const/16 v4, 0x50

    if-ne v3, v4, :cond_0

    const/4 v3, 0x2

    aget-byte v3, v1, v3

    const/16 v4, 0x44

    if-ne v3, v4, :cond_0

    const/4 v3, 0x3

    aget-byte v1, v1, v3
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_1

    const/16 v3, 0x46

    if-ne v1, v3, :cond_0

    move v0, p1

    .line 1534
    :cond_0
    :try_start_2
    invoke-virtual {v2}, Ljava/io/FileInputStream;->close()V
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_0

    :catchall_0
    return v0

    :catchall_1
    move-object v1, v2

    :catchall_2
    if-eqz v1, :cond_1

    :try_start_3
    invoke-virtual {v1}, Ljava/io/FileInputStream;->close()V
    :try_end_3
    .catchall {:try_start_3 .. :try_end_3} :catchall_3

    :catchall_3
    :cond_1
    return v0
.end method

.method private js(Ljava/lang/String;)V
    .locals 2

    .line 1480
    iget-object v0, p0, Lapp/youssef/adhkar/Bridge;->act:Landroid/app/Activity;

    new-instance v1, Lapp/youssef/adhkar/Bridge$26;

    invoke-direct {v1, p0, p1}, Lapp/youssef/adhkar/Bridge$26;-><init>(Lapp/youssef/adhkar/Bridge;Ljava/lang/String;)V

    invoke-virtual {v0, v1}, Landroid/app/Activity;->runOnUiThread(Ljava/lang/Runnable;)V

    return-void
.end method

.method private locCallback(DDLjava/lang/String;Ljava/lang/String;)V
    .locals 3

    const-string v0, "window.onDeviceLoc&&window.onDeviceLoc("

    .line 679
    :try_start_0
    new-instance v1, Lorg/json/JSONObject;

    invoke-direct {v1}, Lorg/json/JSONObject;-><init>()V

    const-string v2, "lat"

    .line 680
    invoke-virtual {v1, v2, p1, p2}, Lorg/json/JSONObject;->put(Ljava/lang/String;D)Lorg/json/JSONObject;

    const-string p1, "lon"

    .line 681
    invoke-virtual {v1, p1, p3, p4}, Lorg/json/JSONObject;->put(Ljava/lang/String;D)Lorg/json/JSONObject;

    const-string p1, "name"

    if-nez p5, :cond_0

    const-string p5, ""

    .line 682
    :cond_0
    invoke-virtual {v1, p1, p5}, Lorg/json/JSONObject;->put(Ljava/lang/String;Ljava/lang/Object;)Lorg/json/JSONObject;

    if-eqz p6, :cond_1

    const-string p1, "err"

    .line 683
    invoke-virtual {v1, p1, p6}, Lorg/json/JSONObject;->put(Ljava/lang/String;Ljava/lang/Object;)Lorg/json/JSONObject;

    .line 684
    :cond_1
    invoke-virtual {v1}, Lorg/json/JSONObject;->toString()Ljava/lang/String;

    move-result-object p1

    new-instance p2, Ljava/lang/StringBuilder;

    invoke-direct {p2, v0}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    invoke-virtual {p2, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    const-string p1, ")"

    invoke-virtual {p2, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    invoke-virtual {p2}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    move-result-object p1

    .line 685
    sget-object p2, Lapp/youssef/adhkar/MainActivity;->WEB:Landroid/webkit/WebView;

    if-eqz p2, :cond_2

    sget-object p2, Lapp/youssef/adhkar/MainActivity;->WEB:Landroid/webkit/WebView;

    const/4 p3, 0x0

    invoke-virtual {p2, p1, p3}, Landroid/webkit/WebView;->evaluateJavascript(Ljava/lang/String;Landroid/webkit/ValueCallback;)V
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    :catch_0
    :cond_2
    return-void
.end method

.method private muxImageAudio([IIILjava/io/File;Ljava/io/File;J)V
    .locals 37
    .annotation system Ldalvik/annotation/Throws;
        value = {
            Ljava/lang/Exception;
        }
    .end annotation

    move/from16 v0, p2

    move/from16 v1, p3

    const-wide/16 v2, 0x3e7

    add-long v2, p6, v2

    const-wide/16 v4, 0x3e8

    .line 1053
    div-long/2addr v2, v4

    const-wide/16 v6, 0x1

    add-long/2addr v2, v6

    const-wide/16 v6, 0x2

    invoke-static {v6, v7, v2, v3}, Ljava/lang/Math;->max(JJ)J

    move-result-wide v2

    long-to-int v2, v2

    const-string v3, "video/avc"

    .line 1055
    invoke-static {v3, v0, v1}, Landroid/media/MediaFormat;->createVideoFormat(Ljava/lang/String;II)Landroid/media/MediaFormat;

    move-result-object v6

    const-string v7, "color-format"

    const v8, 0x7f420888

    .line 1056
    invoke-virtual {v6, v7, v8}, Landroid/media/MediaFormat;->setInteger(Ljava/lang/String;I)V

    const v7, 0x2625a0

    const-string v8, "bitrate"

    .line 1057
    invoke-virtual {v6, v8, v7}, Landroid/media/MediaFormat;->setInteger(Ljava/lang/String;I)V

    const-string v7, "frame-rate"

    const/4 v9, 0x1

    .line 1058
    invoke-virtual {v6, v7, v9}, Landroid/media/MediaFormat;->setInteger(Ljava/lang/String;I)V

    const-string v7, "i-frame-interval"

    .line 1059
    invoke-virtual {v6, v7, v9}, Landroid/media/MediaFormat;->setInteger(Ljava/lang/String;I)V

    .line 1060
    invoke-static {v3}, Landroid/media/MediaCodec;->createEncoderByType(Ljava/lang/String;)Landroid/media/MediaCodec;

    move-result-object v3

    const/4 v7, 0x0

    .line 1061
    invoke-virtual {v3, v6, v7, v7, v9}, Landroid/media/MediaCodec;->configure(Landroid/media/MediaFormat;Landroid/view/Surface;Landroid/media/MediaCrypto;I)V

    .line 1062
    invoke-virtual {v3}, Landroid/media/MediaCodec;->start()V

    .line 1064
    new-instance v6, Ljava/util/ArrayList;

    invoke-direct {v6}, Ljava/util/ArrayList;-><init>()V

    .line 1065
    new-instance v14, Ljava/util/ArrayList;

    invoke-direct {v14}, Ljava/util/ArrayList;-><init>()V

    .line 1067
    new-instance v15, Landroid/media/MediaCodec$BufferInfo;

    invoke-direct {v15}, Landroid/media/MediaCodec$BufferInfo;-><init>()V

    move-object v11, v7

    const/4 v10, 0x0

    const/4 v12, 0x0

    const/16 v17, 0x0

    :goto_0
    add-int/lit8 v18, v10, 0x1

    const v13, 0x9c40

    move-object v5, v8

    const-wide/16 v7, 0x4e20

    if-ge v10, v13, :cond_8

    if-nez v17, :cond_3

    .line 1071
    invoke-virtual {v3, v7, v8}, Landroid/media/MediaCodec;->dequeueInputBuffer(J)I

    move-result v13

    if-ltz v13, :cond_3

    const-wide/32 v22, 0xf4240

    if-ge v12, v2, :cond_2

    .line 1074
    invoke-virtual {v3, v13}, Landroid/media/MediaCodec;->getInputImage(I)Landroid/media/Image;

    move-result-object v10

    move-object/from16 v9, p1

    if-eqz v10, :cond_0

    .line 1075
    invoke-static {v10, v9, v0, v1}, Lapp/youssef/adhkar/Bridge;->fillYuv(Landroid/media/Image;[III)V

    .line 1077
    :cond_0
    :try_start_0
    invoke-virtual {v3, v13}, Landroid/media/MediaCodec;->getInputBuffer(I)Ljava/nio/ByteBuffer;

    move-result-object v10

    if-eqz v10, :cond_1

    invoke-virtual {v10}, Ljava/nio/ByteBuffer;->capacity()I

    move-result v10
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    goto :goto_1

    :cond_1
    const/4 v10, 0x0

    :goto_1
    move/from16 v25, v10

    goto :goto_2

    :catch_0
    const/16 v25, 0x0

    :goto_2
    const/16 v26, 0x0

    move-object/from16 v27, v5

    int-to-long v4, v12

    mul-long v4, v4, v22

    const/16 v22, 0x0

    move-object v10, v3

    move-object/from16 v28, v11

    move v11, v13

    move v13, v12

    move/from16 v12, v26

    move v7, v13

    move/from16 v13, v25

    move-object v8, v14

    move-object/from16 v30, v15

    move-wide v14, v4

    move/from16 v16, v22

    .line 1078
    invoke-virtual/range {v10 .. v16}, Landroid/media/MediaCodec;->queueInputBuffer(IIIJI)V

    add-int/lit8 v12, v7, 0x1

    goto :goto_3

    :cond_2
    move-object/from16 v9, p1

    move-object/from16 v27, v5

    move-object/from16 v28, v11

    move v7, v12

    move-object v8, v14

    move-object/from16 v30, v15

    const/4 v12, 0x0

    const/4 v4, 0x0

    int-to-long v10, v7

    mul-long v14, v10, v22

    const/16 v16, 0x4

    move-object v10, v3

    move v11, v13

    move v13, v4

    .line 1081
    invoke-virtual/range {v10 .. v16}, Landroid/media/MediaCodec;->queueInputBuffer(IIIJI)V

    move v12, v7

    move-object/from16 v4, v30

    const-wide/16 v10, 0x4e20

    const/16 v17, 0x1

    goto :goto_4

    :cond_3
    move-object/from16 v9, p1

    move-object/from16 v27, v5

    move-object/from16 v28, v11

    move v7, v12

    move-object v8, v14

    move-object/from16 v30, v15

    move v12, v7

    :goto_3
    move-object/from16 v4, v30

    const-wide/16 v10, 0x4e20

    .line 1086
    :goto_4
    invoke-virtual {v3, v4, v10, v11}, Landroid/media/MediaCodec;->dequeueOutputBuffer(Landroid/media/MediaCodec$BufferInfo;J)I

    move-result v5

    const/4 v7, -0x2

    if-ne v5, v7, :cond_4

    .line 1088
    invoke-virtual {v3}, Landroid/media/MediaCodec;->getOutputFormat()Landroid/media/MediaFormat;

    move-result-object v11

    const/4 v10, 0x0

    goto :goto_5

    :cond_4
    if-ltz v5, :cond_6

    .line 1090
    invoke-virtual {v3, v5}, Landroid/media/MediaCodec;->getOutputBuffer(I)Ljava/nio/ByteBuffer;

    move-result-object v7

    if-eqz v7, :cond_5

    .line 1091
    iget v10, v4, Landroid/media/MediaCodec$BufferInfo;->size:I

    if-lez v10, :cond_5

    .line 1092
    iget v10, v4, Landroid/media/MediaCodec$BufferInfo;->offset:I

    invoke-virtual {v7, v10}, Ljava/nio/ByteBuffer;->position(I)Ljava/nio/Buffer;

    move-result-object v10

    check-cast v10, Ljava/nio/ByteBuffer;

    iget v10, v4, Landroid/media/MediaCodec$BufferInfo;->offset:I

    iget v11, v4, Landroid/media/MediaCodec$BufferInfo;->size:I

    add-int/2addr v10, v11

    invoke-virtual {v7, v10}, Ljava/nio/ByteBuffer;->limit(I)Ljava/nio/Buffer;

    move-result-object v10

    check-cast v10, Ljava/nio/ByteBuffer;

    .line 1093
    iget v10, v4, Landroid/media/MediaCodec$BufferInfo;->size:I

    new-array v11, v10, [B

    invoke-virtual {v7, v11}, Ljava/nio/ByteBuffer;->get([B)Ljava/nio/ByteBuffer;

    .line 1094
    new-instance v7, Landroid/media/MediaCodec$BufferInfo;

    invoke-direct {v7}, Landroid/media/MediaCodec$BufferInfo;-><init>()V

    const/16 v31, 0x0

    .line 1095
    iget-wide v13, v4, Landroid/media/MediaCodec$BufferInfo;->presentationTimeUs:J

    iget v15, v4, Landroid/media/MediaCodec$BufferInfo;->flags:I

    move-object/from16 v30, v7

    move/from16 v32, v10

    move-wide/from16 v33, v13

    move/from16 v35, v15

    invoke-virtual/range {v30 .. v35}, Landroid/media/MediaCodec$BufferInfo;->set(IIJI)V

    .line 1096
    invoke-virtual {v6, v11}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    invoke-virtual {v8, v7}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 1098
    :cond_5
    iget v7, v4, Landroid/media/MediaCodec$BufferInfo;->flags:I

    const/4 v10, 0x0

    .line 1099
    invoke-virtual {v3, v5, v10}, Landroid/media/MediaCodec;->releaseOutputBuffer(IZ)V

    and-int/lit8 v5, v7, 0x4

    if-eqz v5, :cond_7

    goto :goto_6

    :cond_6
    const/4 v10, 0x0

    :cond_7
    move-object/from16 v11, v28

    :goto_5
    move-object v15, v4

    move-object v14, v8

    move/from16 v10, v18

    move-object/from16 v8, v27

    const-wide/16 v4, 0x3e8

    const/4 v7, 0x0

    const/4 v9, 0x1

    goto/16 :goto_0

    :cond_8
    move-object/from16 v27, v5

    move-object/from16 v28, v11

    move-object v8, v14

    move-object v4, v15

    const/4 v10, 0x0

    .line 1103
    :goto_6
    :try_start_1
    invoke-virtual {v3}, Landroid/media/MediaCodec;->stop()V
    :try_end_1
    .catch Ljava/lang/Exception; {:try_start_1 .. :try_end_1} :catch_1

    .line 1104
    :catch_1
    :try_start_2
    invoke-virtual {v3}, Landroid/media/MediaCodec;->release()V
    :try_end_2
    .catch Ljava/lang/Exception; {:try_start_2 .. :try_end_2} :catch_2

    .line 1106
    :catch_2
    new-instance v0, Landroid/media/MediaExtractor;

    invoke-direct {v0}, Landroid/media/MediaExtractor;-><init>()V

    .line 1107
    invoke-virtual/range {p4 .. p4}, Ljava/io/File;->getAbsolutePath()Ljava/lang/String;

    move-result-object v1

    invoke-virtual {v0, v1}, Landroid/media/MediaExtractor;->setDataSource(Ljava/lang/String;)V

    move v13, v10

    .line 1109
    :goto_7
    invoke-virtual {v0}, Landroid/media/MediaExtractor;->getTrackCount()I

    move-result v1

    const-string v2, "mime"

    if-ge v13, v1, :cond_a

    .line 1110
    invoke-virtual {v0, v13}, Landroid/media/MediaExtractor;->getTrackFormat(I)Landroid/media/MediaFormat;

    move-result-object v1

    .line 1111
    invoke-virtual {v1, v2}, Landroid/media/MediaFormat;->getString(Ljava/lang/String;)Ljava/lang/String;

    move-result-object v1

    if-eqz v1, :cond_9

    const-string v5, "audio/"

    .line 1112
    invoke-virtual {v1, v5}, Ljava/lang/String;->startsWith(Ljava/lang/String;)Z

    move-result v1

    if-eqz v1, :cond_9

    goto :goto_8

    :cond_9
    add-int/lit8 v13, v13, 0x1

    goto :goto_7

    :cond_a
    const/4 v13, -0x1

    :goto_8
    if-ltz v13, :cond_21

    .line 1115
    invoke-virtual {v0, v13}, Landroid/media/MediaExtractor;->selectTrack(I)V

    .line 1116
    invoke-virtual {v0, v13}, Landroid/media/MediaExtractor;->getTrackFormat(I)Landroid/media/MediaFormat;

    move-result-object v1

    .line 1117
    invoke-virtual {v1, v2}, Landroid/media/MediaFormat;->getString(Ljava/lang/String;)Ljava/lang/String;

    move-result-object v2

    const-string v5, "sample-rate"

    .line 1118
    invoke-virtual {v1, v5}, Landroid/media/MediaFormat;->containsKey(Ljava/lang/String;)Z

    move-result v7

    if-eqz v7, :cond_b

    invoke-virtual {v1, v5}, Landroid/media/MediaFormat;->getInteger(Ljava/lang/String;)I

    move-result v5

    goto :goto_9

    :cond_b
    const v5, 0xac44

    :goto_9
    const-string v7, "channel-count"

    .line 1119
    invoke-virtual {v1, v7}, Landroid/media/MediaFormat;->containsKey(Ljava/lang/String;)Z

    move-result v9

    const/4 v11, 0x2

    if-eqz v9, :cond_c

    invoke-virtual {v1, v7}, Landroid/media/MediaFormat;->getInteger(Ljava/lang/String;)I

    move-result v7

    goto :goto_a

    :cond_c
    move v7, v11

    .line 1120
    :goto_a
    invoke-static {v2}, Landroid/media/MediaCodec;->createDecoderByType(Ljava/lang/String;)Landroid/media/MediaCodec;

    move-result-object v2

    const/4 v9, 0x0

    .line 1121
    invoke-virtual {v2, v1, v9, v9, v10}, Landroid/media/MediaCodec;->configure(Landroid/media/MediaFormat;Landroid/view/Surface;Landroid/media/MediaCrypto;I)V

    .line 1122
    invoke-virtual {v2}, Landroid/media/MediaCodec;->start()V

    const-string v1, "audio/mp4a-latm"

    .line 1123
    invoke-static {v1, v5, v7}, Landroid/media/MediaFormat;->createAudioFormat(Ljava/lang/String;II)Landroid/media/MediaFormat;

    move-result-object v5

    const-string v7, "aac-profile"

    .line 1124
    invoke-virtual {v5, v7, v11}, Landroid/media/MediaFormat;->setInteger(Ljava/lang/String;I)V

    const v7, 0x1f400

    move-object/from16 v9, v27

    .line 1125
    invoke-virtual {v5, v9, v7}, Landroid/media/MediaFormat;->setInteger(Ljava/lang/String;I)V

    const-string v7, "max-input-size"

    const/high16 v9, 0x10000

    .line 1126
    invoke-virtual {v5, v7, v9}, Landroid/media/MediaFormat;->setInteger(Ljava/lang/String;I)V

    .line 1127
    invoke-static {v1}, Landroid/media/MediaCodec;->createEncoderByType(Ljava/lang/String;)Landroid/media/MediaCodec;

    move-result-object v1

    const/4 v7, 0x1

    const/4 v9, 0x0

    .line 1128
    invoke-virtual {v1, v5, v9, v9, v7}, Landroid/media/MediaCodec;->configure(Landroid/media/MediaFormat;Landroid/view/Surface;Landroid/media/MediaCrypto;I)V

    .line 1129
    invoke-virtual {v1}, Landroid/media/MediaCodec;->start()V

    .line 1131
    new-instance v5, Ljava/util/ArrayList;

    invoke-direct {v5}, Ljava/util/ArrayList;-><init>()V

    .line 1132
    new-instance v11, Ljava/util/ArrayList;

    invoke-direct {v11}, Ljava/util/ArrayList;-><init>()V

    const-wide/16 v12, 0x3e8

    mul-long v19, p6, v12

    move v13, v10

    move/from16 v21, v13

    move/from16 v22, v21

    move/from16 v23, v22

    move/from16 v24, v23

    :goto_b
    if-nez v21, :cond_19

    add-int/lit8 v25, v13, 0x1

    const v12, 0x61a80

    if-ge v13, v12, :cond_19

    const-wide/16 v14, 0x2710

    if-nez v22, :cond_f

    .line 1139
    invoke-virtual {v2, v14, v15}, Landroid/media/MediaCodec;->dequeueInputBuffer(J)I

    move-result v13

    if-ltz v13, :cond_f

    .line 1141
    invoke-virtual {v2, v13}, Landroid/media/MediaCodec;->getInputBuffer(I)Ljava/nio/ByteBuffer;

    move-result-object v12

    if-nez v12, :cond_d

    const/16 v16, -0x1

    goto :goto_c

    .line 1142
    :cond_d
    invoke-virtual {v0, v12, v10}, Landroid/media/MediaExtractor;->readSampleData(Ljava/nio/ByteBuffer;I)I

    move-result v12

    move/from16 v16, v12

    :goto_c
    if-gez v16, :cond_e

    const/16 v16, 0x0

    const/16 v17, 0x0

    const-wide/16 v30, 0x0

    const/16 v18, 0x4

    move-object v12, v2

    move-object/from16 v26, v8

    move-wide v7, v14

    move/from16 v14, v16

    move/from16 v15, v17

    move-wide/from16 v16, v30

    .line 1143
    invoke-virtual/range {v12 .. v18}, Landroid/media/MediaCodec;->queueInputBuffer(IIIJI)V

    const/16 v22, 0x1

    goto :goto_d

    :cond_e
    move-object/from16 v26, v8

    move-wide v7, v14

    const/4 v14, 0x0

    .line 1144
    invoke-virtual {v0}, Landroid/media/MediaExtractor;->getSampleTime()J

    move-result-wide v17

    const/16 v29, 0x0

    move-object v12, v2

    move/from16 v15, v16

    move-wide/from16 v16, v17

    move/from16 v18, v29

    invoke-virtual/range {v12 .. v18}, Landroid/media/MediaCodec;->queueInputBuffer(IIIJI)V

    invoke-virtual {v0}, Landroid/media/MediaExtractor;->advance()Z

    goto :goto_d

    :cond_f
    move-object/from16 v26, v8

    move-wide v7, v14

    :goto_d
    if-nez v23, :cond_13

    .line 1148
    invoke-virtual {v2, v4, v7, v8}, Landroid/media/MediaCodec;->dequeueOutputBuffer(Landroid/media/MediaCodec$BufferInfo;J)I

    move-result v15

    if-ltz v15, :cond_11

    .line 1150
    iget v14, v4, Landroid/media/MediaCodec$BufferInfo;->flags:I

    .line 1151
    invoke-virtual {v2, v15}, Landroid/media/MediaCodec;->getOutputBuffer(I)Ljava/nio/ByteBuffer;

    move-result-object v12

    if-eqz v12, :cond_10

    .line 1152
    iget v13, v4, Landroid/media/MediaCodec$BufferInfo;->size:I

    if-lez v13, :cond_10

    iget-wide v7, v4, Landroid/media/MediaCodec$BufferInfo;->presentationTimeUs:J

    cmp-long v7, v7, v19

    if-gtz v7, :cond_10

    const-wide/16 v7, 0x4e20

    .line 1153
    invoke-virtual {v1, v7, v8}, Landroid/media/MediaCodec;->dequeueInputBuffer(J)I

    move-result v13

    if-ltz v13, :cond_10

    .line 1155
    invoke-virtual {v1, v13}, Landroid/media/MediaCodec;->getInputBuffer(I)Ljava/nio/ByteBuffer;

    move-result-object v7

    if-eqz v7, :cond_10

    .line 1157
    invoke-virtual {v7}, Ljava/nio/ByteBuffer;->clear()Ljava/nio/Buffer;

    move-result-object v8

    check-cast v8, Ljava/nio/ByteBuffer;

    .line 1158
    iget v8, v4, Landroid/media/MediaCodec$BufferInfo;->offset:I

    invoke-virtual {v12, v8}, Ljava/nio/ByteBuffer;->position(I)Ljava/nio/Buffer;

    move-result-object v8

    check-cast v8, Ljava/nio/ByteBuffer;

    iget v8, v4, Landroid/media/MediaCodec$BufferInfo;->offset:I

    iget v3, v4, Landroid/media/MediaCodec$BufferInfo;->size:I

    add-int/2addr v8, v3

    invoke-virtual {v12, v8}, Ljava/nio/ByteBuffer;->limit(I)Ljava/nio/Buffer;

    move-result-object v3

    check-cast v3, Ljava/nio/ByteBuffer;

    .line 1159
    invoke-virtual {v7, v12}, Ljava/nio/ByteBuffer;->put(Ljava/nio/ByteBuffer;)Ljava/nio/ByteBuffer;

    .line 1160
    invoke-virtual {v7, v10}, Ljava/nio/ByteBuffer;->position(I)Ljava/nio/Buffer;

    move-result-object v3

    check-cast v3, Ljava/nio/ByteBuffer;

    iget v3, v4, Landroid/media/MediaCodec$BufferInfo;->size:I

    invoke-virtual {v7, v3}, Ljava/nio/ByteBuffer;->limit(I)Ljava/nio/Buffer;

    move-result-object v3

    check-cast v3, Ljava/nio/ByteBuffer;

    const/4 v3, 0x0

    .line 1161
    iget v7, v4, Landroid/media/MediaCodec$BufferInfo;->size:I

    move-object/from16 p2, v9

    iget-wide v8, v4, Landroid/media/MediaCodec$BufferInfo;->presentationTimeUs:J

    const/16 v17, 0x0

    move-object v12, v11

    move-object v11, v1

    move-object/from16 v36, v12

    move v12, v13

    move v13, v3

    move v3, v14

    move v14, v7

    move v7, v15

    move-wide v15, v8

    invoke-virtual/range {v11 .. v17}, Landroid/media/MediaCodec;->queueInputBuffer(IIIJI)V

    goto :goto_e

    :cond_10
    move-object/from16 p2, v9

    move-object/from16 v36, v11

    move v3, v14

    move v7, v15

    .line 1165
    :goto_e
    invoke-virtual {v2, v7, v10}, Landroid/media/MediaCodec;->releaseOutputBuffer(IZ)V

    and-int/lit8 v3, v3, 0x4

    if-eqz v3, :cond_12

    const/16 v23, 0x1

    goto :goto_f

    :cond_11
    move-object/from16 p2, v9

    move-object/from16 v36, v11

    :cond_12
    :goto_f
    const-wide/16 v7, 0x4e20

    goto :goto_10

    :cond_13
    move-object/from16 p2, v9

    move-object/from16 v36, v11

    const-wide/16 v7, 0x4e20

    if-nez v24, :cond_14

    .line 1169
    invoke-virtual {v1, v7, v8}, Landroid/media/MediaCodec;->dequeueInputBuffer(J)I

    move-result v12

    if-ltz v12, :cond_14

    const/4 v13, 0x0

    const/4 v14, 0x0

    const/16 v17, 0x4

    move-object v11, v1

    move-wide/from16 v15, v19

    .line 1170
    invoke-virtual/range {v11 .. v17}, Landroid/media/MediaCodec;->queueInputBuffer(IIIJI)V

    const-wide/16 v11, 0x2710

    const/16 v24, 0x1

    goto :goto_11

    :cond_14
    :goto_10
    const-wide/16 v11, 0x2710

    .line 1172
    :goto_11
    invoke-virtual {v1, v4, v11, v12}, Landroid/media/MediaCodec;->dequeueOutputBuffer(Landroid/media/MediaCodec$BufferInfo;J)I

    move-result v3

    const/4 v9, -0x2

    if-ne v3, v9, :cond_15

    .line 1174
    invoke-virtual {v1}, Landroid/media/MediaCodec;->getOutputFormat()Landroid/media/MediaFormat;

    move-result-object v3

    move-object/from16 v7, v36

    goto :goto_13

    :cond_15
    if-ltz v3, :cond_17

    .line 1176
    invoke-virtual {v1, v3}, Landroid/media/MediaCodec;->getOutputBuffer(I)Ljava/nio/ByteBuffer;

    move-result-object v11

    if-eqz v11, :cond_16

    .line 1177
    iget v12, v4, Landroid/media/MediaCodec$BufferInfo;->size:I

    if-lez v12, :cond_16

    iget-wide v12, v4, Landroid/media/MediaCodec$BufferInfo;->presentationTimeUs:J

    cmp-long v12, v12, v19

    if-gtz v12, :cond_16

    .line 1178
    iget v12, v4, Landroid/media/MediaCodec$BufferInfo;->offset:I

    invoke-virtual {v11, v12}, Ljava/nio/ByteBuffer;->position(I)Ljava/nio/Buffer;

    move-result-object v12

    check-cast v12, Ljava/nio/ByteBuffer;

    iget v12, v4, Landroid/media/MediaCodec$BufferInfo;->offset:I

    iget v13, v4, Landroid/media/MediaCodec$BufferInfo;->size:I

    add-int/2addr v12, v13

    invoke-virtual {v11, v12}, Ljava/nio/ByteBuffer;->limit(I)Ljava/nio/Buffer;

    move-result-object v12

    check-cast v12, Ljava/nio/ByteBuffer;

    .line 1179
    iget v15, v4, Landroid/media/MediaCodec$BufferInfo;->size:I

    new-array v12, v15, [B

    invoke-virtual {v11, v12}, Ljava/nio/ByteBuffer;->get([B)Ljava/nio/ByteBuffer;

    .line 1180
    new-instance v11, Landroid/media/MediaCodec$BufferInfo;

    invoke-direct {v11}, Landroid/media/MediaCodec$BufferInfo;-><init>()V

    const/4 v14, 0x0

    .line 1181
    iget-wide v7, v4, Landroid/media/MediaCodec$BufferInfo;->presentationTimeUs:J

    iget v13, v4, Landroid/media/MediaCodec$BufferInfo;->flags:I

    move/from16 v18, v13

    move-object v13, v11

    move-wide/from16 v16, v7

    invoke-virtual/range {v13 .. v18}, Landroid/media/MediaCodec$BufferInfo;->set(IIJI)V

    .line 1182
    invoke-virtual {v5, v12}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    move-object/from16 v7, v36

    invoke-virtual {v7, v11}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    goto :goto_12

    :cond_16
    move-object/from16 v7, v36

    .line 1184
    :goto_12
    iget v8, v4, Landroid/media/MediaCodec$BufferInfo;->flags:I

    .line 1185
    invoke-virtual {v1, v3, v10}, Landroid/media/MediaCodec;->releaseOutputBuffer(IZ)V

    and-int/lit8 v3, v8, 0x4

    if-eqz v3, :cond_18

    move-object/from16 v3, p2

    const/16 v21, 0x1

    goto :goto_13

    :cond_17
    move-object/from16 v7, v36

    :cond_18
    move-object/from16 v3, p2

    :goto_13
    move-object v9, v3

    move-object v11, v7

    move/from16 v13, v25

    move-object/from16 v8, v26

    const/4 v7, 0x1

    goto/16 :goto_b

    :cond_19
    move-object/from16 v26, v8

    move-object/from16 p2, v9

    move-object v7, v11

    .line 1189
    :try_start_3
    invoke-virtual {v2}, Landroid/media/MediaCodec;->stop()V
    :try_end_3
    .catch Ljava/lang/Exception; {:try_start_3 .. :try_end_3} :catch_3

    .line 1190
    :catch_3
    :try_start_4
    invoke-virtual {v2}, Landroid/media/MediaCodec;->release()V
    :try_end_4
    .catch Ljava/lang/Exception; {:try_start_4 .. :try_end_4} :catch_4

    .line 1191
    :catch_4
    :try_start_5
    invoke-virtual {v1}, Landroid/media/MediaCodec;->stop()V
    :try_end_5
    .catch Ljava/lang/Exception; {:try_start_5 .. :try_end_5} :catch_5

    .line 1192
    :catch_5
    :try_start_6
    invoke-virtual {v1}, Landroid/media/MediaCodec;->release()V
    :try_end_6
    .catch Ljava/lang/Exception; {:try_start_6 .. :try_end_6} :catch_6

    .line 1193
    :catch_6
    :try_start_7
    invoke-virtual {v0}, Landroid/media/MediaExtractor;->release()V
    :try_end_7
    .catch Ljava/lang/Exception; {:try_start_7 .. :try_end_7} :catch_7

    :catch_7
    move-object/from16 v11, v28

    if-eqz v11, :cond_20

    if-eqz p2, :cond_1f

    .line 1197
    invoke-virtual {v6}, Ljava/util/ArrayList;->isEmpty()Z

    move-result v0

    if-nez v0, :cond_1e

    .line 1198
    invoke-virtual {v5}, Ljava/util/ArrayList;->isEmpty()Z

    move-result v0

    if-nez v0, :cond_1d

    .line 1199
    invoke-virtual/range {p5 .. p5}, Ljava/io/File;->exists()Z

    move-result v0

    if-eqz v0, :cond_1a

    invoke-virtual/range {p5 .. p5}, Ljava/io/File;->delete()Z

    .line 1200
    :cond_1a
    new-instance v0, Landroid/media/MediaMuxer;

    invoke-virtual/range {p5 .. p5}, Ljava/io/File;->getAbsolutePath()Ljava/lang/String;

    move-result-object v1

    invoke-direct {v0, v1, v10}, Landroid/media/MediaMuxer;-><init>(Ljava/lang/String;I)V

    .line 1201
    invoke-virtual {v0, v11}, Landroid/media/MediaMuxer;->addTrack(Landroid/media/MediaFormat;)I

    move-result v1

    move-object/from16 v9, p2

    .line 1202
    invoke-virtual {v0, v9}, Landroid/media/MediaMuxer;->addTrack(Landroid/media/MediaFormat;)I

    move-result v2

    .line 1203
    invoke-virtual {v0}, Landroid/media/MediaMuxer;->start()V

    move v13, v10

    .line 1204
    :goto_14
    invoke-virtual {v6}, Ljava/util/ArrayList;->size()I

    move-result v3

    if-ge v13, v3, :cond_1b

    invoke-virtual {v6, v13}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    move-result-object v3

    check-cast v3, [B

    invoke-static {v3}, Ljava/nio/ByteBuffer;->wrap([B)Ljava/nio/ByteBuffer;

    move-result-object v3

    move-object/from16 v4, v26

    invoke-virtual {v4, v13}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    move-result-object v8

    check-cast v8, Landroid/media/MediaCodec$BufferInfo;

    invoke-virtual {v0, v1, v3, v8}, Landroid/media/MediaMuxer;->writeSampleData(ILjava/nio/ByteBuffer;Landroid/media/MediaCodec$BufferInfo;)V

    add-int/lit8 v13, v13, 0x1

    goto :goto_14

    :cond_1b
    move v13, v10

    .line 1205
    :goto_15
    invoke-virtual {v5}, Ljava/util/ArrayList;->size()I

    move-result v1

    if-ge v13, v1, :cond_1c

    invoke-virtual {v5, v13}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    move-result-object v1

    check-cast v1, [B

    invoke-static {v1}, Ljava/nio/ByteBuffer;->wrap([B)Ljava/nio/ByteBuffer;

    move-result-object v1

    invoke-virtual {v7, v13}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    move-result-object v3

    check-cast v3, Landroid/media/MediaCodec$BufferInfo;

    invoke-virtual {v0, v2, v1, v3}, Landroid/media/MediaMuxer;->writeSampleData(ILjava/nio/ByteBuffer;Landroid/media/MediaCodec$BufferInfo;)V

    add-int/lit8 v13, v13, 0x1

    goto :goto_15

    .line 1206
    :cond_1c
    :try_start_8
    invoke-virtual {v0}, Landroid/media/MediaMuxer;->stop()V
    :try_end_8
    .catch Ljava/lang/Exception; {:try_start_8 .. :try_end_8} :catch_8

    .line 1207
    :catch_8
    :try_start_9
    invoke-virtual {v0}, Landroid/media/MediaMuxer;->release()V
    :try_end_9
    .catch Ljava/lang/Exception; {:try_start_9 .. :try_end_9} :catch_9

    :catch_9
    return-void

    .line 1198
    :cond_1d
    new-instance v0, Ljava/lang/Exception;

    const-string v1, "noadata"

    invoke-direct {v0, v1}, Ljava/lang/Exception;-><init>(Ljava/lang/String;)V

    throw v0

    .line 1197
    :cond_1e
    new-instance v0, Ljava/lang/Exception;

    const-string v1, "novdata"

    invoke-direct {v0, v1}, Ljava/lang/Exception;-><init>(Ljava/lang/String;)V

    throw v0

    .line 1196
    :cond_1f
    new-instance v0, Ljava/lang/Exception;

    const-string v1, "noaout"

    invoke-direct {v0, v1}, Ljava/lang/Exception;-><init>(Ljava/lang/String;)V

    throw v0

    .line 1195
    :cond_20
    new-instance v0, Ljava/lang/Exception;

    const-string v1, "novout"

    invoke-direct {v0, v1}, Ljava/lang/Exception;-><init>(Ljava/lang/String;)V

    throw v0

    .line 1114
    :cond_21
    new-instance v0, Ljava/lang/Exception;

    const-string v1, "noaudio"

    invoke-direct {v0, v1}, Ljava/lang/Exception;-><init>(Ljava/lang/String;)V

    throw v0
.end method

.method private pageDir()Ljava/io/File;
    .locals 3

    .line 951
    new-instance v0, Ljava/io/File;

    iget-object v1, p0, Lapp/youssef/adhkar/Bridge;->act:Landroid/app/Activity;

    invoke-virtual {v1}, Landroid/app/Activity;->getCacheDir()Ljava/io/File;

    move-result-object v1

    const-string v2, "bookpg"

    invoke-direct {v0, v1, v2}, Ljava/io/File;-><init>(Ljava/io/File;Ljava/lang/String;)V

    .line 952
    invoke-virtual {v0}, Ljava/io/File;->exists()Z

    move-result v1

    if-nez v1, :cond_0

    invoke-virtual {v0}, Ljava/io/File;->mkdirs()Z

    :cond_0
    return-object v0
.end method

.method private recFile()Ljava/io/File;
    .locals 3

    .line 482
    new-instance v0, Ljava/io/File;

    iget-object v1, p0, Lapp/youssef/adhkar/Bridge;->act:Landroid/app/Activity;

    invoke-virtual {v1}, Landroid/app/Activity;->getCacheDir()Ljava/io/File;

    move-result-object v1

    const-string v2, "my-recitation.m4a"

    invoke-direct {v0, v1, v2}, Ljava/io/File;-><init>(Ljava/io/File;Ljava/lang/String;)V

    return-object v0
.end method

.method private static safeId(Ljava/lang/String;)Ljava/lang/String;
    .locals 2

    if-nez p0, :cond_0

    const-string p0, "b"

    return-object p0

    :cond_0
    const-string v0, "[^A-Za-z0-9_-]"

    const-string v1, "_"

    .line 1477
    invoke-virtual {p0, v0, v1}, Ljava/lang/String;->replaceAll(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    move-result-object p0

    return-object p0
.end method

.method private sp()Landroid/content/SharedPreferences;
    .locals 3

    .line 40
    iget-object v0, p0, Lapp/youssef/adhkar/Bridge;->act:Landroid/app/Activity;

    const-string v1, "youssef"

    const/4 v2, 0x0

    invoke-virtual {v0, v1, v2}, Landroid/app/Activity;->getSharedPreferences(Ljava/lang/String;I)Landroid/content/SharedPreferences;

    move-result-object v0

    return-object v0
.end method


# virtual methods
.method public adhanPlaying()Z
    .locals 1
    .annotation runtime Landroid/webkit/JavascriptInterface;
    .end annotation

    .line 331
    invoke-static {}, Lapp/youssef/adhkar/AdhanService;->playing()Z

    move-result v0

    return v0
.end method

.method public adhanPreview()Z
    .locals 5
    .annotation runtime Landroid/webkit/JavascriptInterface;
    .end annotation

    const/4 v0, 0x0

    .line 1728
    :try_start_0
    invoke-direct {p0}, Lapp/youssef/adhkar/Bridge;->sp()Landroid/content/SharedPreferences;

    move-result-object v1

    const-string v2, "muezzin"

    const-string v3, "0"

    invoke-interface {v1, v2, v3}, Landroid/content/SharedPreferences;->getString(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    move-result-object v1

    const-string v2, "1"

    .line 1729
    invoke-virtual {v2, v1}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    move-result v1

    const/high16 v2, 0x7f060000

    const v3, 0x7f060001

    if-eqz v1, :cond_0

    move v1, v3

    goto :goto_0

    :cond_0
    move v1, v2

    .line 1730
    :goto_0
    iget-object v4, p0, Lapp/youssef/adhkar/Bridge;->act:Landroid/app/Activity;

    invoke-static {v4, v1}, Landroid/media/MediaPlayer;->create(Landroid/content/Context;I)Landroid/media/MediaPlayer;

    move-result-object v4

    if-nez v4, :cond_2

    .line 1732
    iget-object v4, p0, Lapp/youssef/adhkar/Bridge;->act:Landroid/app/Activity;

    if-ne v1, v3, :cond_1

    goto :goto_1

    :cond_1
    move v2, v3

    :goto_1
    invoke-static {v4, v2}, Landroid/media/MediaPlayer;->create(Landroid/content/Context;I)Landroid/media/MediaPlayer;

    move-result-object v4
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_2

    if-nez v4, :cond_2

    return v0

    :cond_2
    const/4 v1, 0x1

    .line 1736
    :try_start_1
    new-instance v2, Landroid/media/AudioAttributes$Builder;

    invoke-direct {v2}, Landroid/media/AudioAttributes$Builder;-><init>()V

    .line 1737
    invoke-virtual {v2, v1}, Landroid/media/AudioAttributes$Builder;->setUsage(I)Landroid/media/AudioAttributes$Builder;

    move-result-object v2

    const/4 v3, 0x2

    .line 1738
    invoke-virtual {v2, v3}, Landroid/media/AudioAttributes$Builder;->setContentType(I)Landroid/media/AudioAttributes$Builder;

    move-result-object v2

    invoke-virtual {v2}, Landroid/media/AudioAttributes$Builder;->build()Landroid/media/AudioAttributes;

    move-result-object v2

    .line 1736
    invoke-virtual {v4, v2}, Landroid/media/MediaPlayer;->setAudioAttributes(Landroid/media/AudioAttributes;)V
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 1741
    :catchall_0
    :try_start_2
    new-instance v2, Lapp/youssef/adhkar/Bridge$30;

    invoke-direct {v2, p0}, Lapp/youssef/adhkar/Bridge$30;-><init>(Lapp/youssef/adhkar/Bridge;)V

    invoke-virtual {v4, v2}, Landroid/media/MediaPlayer;->setOnCompletionListener(Landroid/media/MediaPlayer$OnCompletionListener;)V

    .line 1744
    iget-object v2, p0, Lapp/youssef/adhkar/Bridge;->prevPlayer:Landroid/media/MediaPlayer;
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_2

    if-eqz v2, :cond_3

    :try_start_3
    invoke-virtual {v2}, Landroid/media/MediaPlayer;->release()V
    :try_end_3
    .catchall {:try_start_3 .. :try_end_3} :catchall_1

    .line 1745
    :catchall_1
    :cond_3
    :try_start_4
    iput-object v4, p0, Lapp/youssef/adhkar/Bridge;->prevPlayer:Landroid/media/MediaPlayer;

    .line 1746
    invoke-virtual {v4}, Landroid/media/MediaPlayer;->start()V
    :try_end_4
    .catchall {:try_start_4 .. :try_end_4} :catchall_2

    return v1

    :catchall_2
    return v0
.end method

.method public adhanPreviewStop()V
    .locals 1
    .annotation runtime Landroid/webkit/JavascriptInterface;
    .end annotation

    .line 1753
    :try_start_0
    iget-object v0, p0, Lapp/youssef/adhkar/Bridge;->prevPlayer:Landroid/media/MediaPlayer;

    if-eqz v0, :cond_0

    invoke-virtual {v0}, Landroid/media/MediaPlayer;->release()V

    const/4 v0, 0x0

    iput-object v0, p0, Lapp/youssef/adhkar/Bridge;->prevPlayer:Landroid/media/MediaPlayer;
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    :catchall_0
    :cond_0
    return-void
.end method

.method public adhanStop()V
    .locals 1
    .annotation runtime Landroid/webkit/JavascriptInterface;
    .end annotation

    .line 300
    iget-object v0, p0, Lapp/youssef/adhkar/Bridge;->act:Landroid/app/Activity;

    invoke-static {v0}, Lapp/youssef/adhkar/AdhanService;->stop(Landroid/content/Context;)V

    return-void
.end method

.method public adhanTest(ILjava/lang/String;)V
    .locals 3
    .annotation runtime Landroid/webkit/JavascriptInterface;
    .end annotation

    .line 296
    :try_start_0
    iget-object v0, p0, Lapp/youssef/adhkar/Bridge;->act:Landroid/app/Activity;

    invoke-static {}, Ljava/lang/System;->currentTimeMillis()J

    move-result-wide v1

    invoke-static {v0, p1, p2, v1, v2}, Lapp/youssef/adhkar/AdhanService;->start(Landroid/content/Context;ILjava/lang/String;J)V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    :catchall_0
    return-void
.end method

.method public askBattery()V
    .locals 2
    .annotation runtime Landroid/webkit/JavascriptInterface;
    .end annotation

    .line 130
    :try_start_0
    iget-object v0, p0, Lapp/youssef/adhkar/Bridge;->act:Landroid/app/Activity;

    new-instance v1, Lapp/youssef/adhkar/Bridge$4;

    invoke-direct {v1, p0}, Lapp/youssef/adhkar/Bridge$4;-><init>(Lapp/youssef/adhkar/Bridge;)V

    invoke-virtual {v0, v1}, Landroid/app/Activity;->runOnUiThread(Ljava/lang/Runnable;)V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    :catchall_0
    return-void
.end method

.method public askClose()V
    .locals 2
    .annotation runtime Landroid/webkit/JavascriptInterface;
    .end annotation

    .line 225
    :try_start_0
    iget-object v0, p0, Lapp/youssef/adhkar/Bridge;->act:Landroid/app/Activity;

    instance-of v1, v0, Lapp/youssef/adhkar/AskActivity;

    if-eqz v1, :cond_0

    check-cast v0, Lapp/youssef/adhkar/AskActivity;

    invoke-virtual {v0}, Lapp/youssef/adhkar/AskActivity;->close()V
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    :catch_0
    :cond_0
    return-void
.end method

.method public askExact()V
    .locals 2
    .annotation runtime Landroid/webkit/JavascriptInterface;
    .end annotation

    .line 120
    :try_start_0
    iget-object v0, p0, Lapp/youssef/adhkar/Bridge;->act:Landroid/app/Activity;

    new-instance v1, Lapp/youssef/adhkar/Bridge$2;

    invoke-direct {v1, p0}, Lapp/youssef/adhkar/Bridge$2;-><init>(Lapp/youssef/adhkar/Bridge;)V

    invoke-virtual {v0, v1}, Landroid/app/Activity;->runOnUiThread(Ljava/lang/Runnable;)V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    :catchall_0
    return-void
.end method

.method public askFocus()V
    .locals 2
    .annotation runtime Landroid/webkit/JavascriptInterface;
    .end annotation

    .line 455
    iget-object v0, p0, Lapp/youssef/adhkar/Bridge;->act:Landroid/app/Activity;

    new-instance v1, Lapp/youssef/adhkar/Bridge$12;

    invoke-direct {v1, p0}, Lapp/youssef/adhkar/Bridge$12;-><init>(Lapp/youssef/adhkar/Bridge;)V

    invoke-virtual {v0, v1}, Landroid/app/Activity;->runOnUiThread(Ljava/lang/Runnable;)V

    return-void
.end method

.method public askFullscreen()V
    .locals 2
    .annotation runtime Landroid/webkit/JavascriptInterface;
    .end annotation

    .line 125
    :try_start_0
    iget-object v0, p0, Lapp/youssef/adhkar/Bridge;->act:Landroid/app/Activity;

    new-instance v1, Lapp/youssef/adhkar/Bridge$3;

    invoke-direct {v1, p0}, Lapp/youssef/adhkar/Bridge$3;-><init>(Lapp/youssef/adhkar/Bridge;)V

    invoke-virtual {v0, v1}, Landroid/app/Activity;->runOnUiThread(Ljava/lang/Runnable;)V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    :catchall_0
    return-void
.end method

.method public askLater()V
    .locals 2
    .annotation runtime Landroid/webkit/JavascriptInterface;
    .end annotation

    .line 223
    :try_start_0
    iget-object v0, p0, Lapp/youssef/adhkar/Bridge;->act:Landroid/app/Activity;

    instance-of v1, v0, Lapp/youssef/adhkar/AskActivity;

    if-eqz v1, :cond_0

    check-cast v0, Lapp/youssef/adhkar/AskActivity;

    invoke-virtual {v0}, Lapp/youssef/adhkar/AskActivity;->later()V
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    :catch_0
    :cond_0
    return-void
.end method

.method public askLocation()V
    .locals 2
    .annotation runtime Landroid/webkit/JavascriptInterface;
    .end annotation

    .line 134
    iget-object v0, p0, Lapp/youssef/adhkar/Bridge;->act:Landroid/app/Activity;

    new-instance v1, Lapp/youssef/adhkar/Bridge$5;

    invoke-direct {v1, p0}, Lapp/youssef/adhkar/Bridge$5;-><init>(Lapp/youssef/adhkar/Bridge;)V

    invoke-virtual {v0, v1}, Landroid/app/Activity;->runOnUiThread(Ljava/lang/Runnable;)V

    return-void
.end method

.method public askNotif()V
    .locals 2
    .annotation runtime Landroid/webkit/JavascriptInterface;
    .end annotation

    .line 107
    sget v0, Landroid/os/Build$VERSION;->SDK_INT:I

    const/16 v1, 0x21

    if-lt v0, v1, :cond_0

    .line 108
    iget-object v0, p0, Lapp/youssef/adhkar/Bridge;->act:Landroid/app/Activity;

    new-instance v1, Lapp/youssef/adhkar/Bridge$1;

    invoke-direct {v1, p0}, Lapp/youssef/adhkar/Bridge$1;-><init>(Lapp/youssef/adhkar/Bridge;)V

    invoke-virtual {v0, v1}, Landroid/app/Activity;->runOnUiThread(Ljava/lang/Runnable;)V

    goto :goto_0

    .line 114
    :cond_0
    iget-object v0, p0, Lapp/youssef/adhkar/Bridge;->act:Landroid/app/Activity;

    check-cast v0, Lapp/youssef/adhkar/MainActivity;

    invoke-virtual {v0}, Lapp/youssef/adhkar/MainActivity;->openNotificationSettings()V

    :goto_0
    return-void
.end method

.method public askOverlay()V
    .locals 2
    .annotation runtime Landroid/webkit/JavascriptInterface;
    .end annotation

    .line 290
    :try_start_0
    iget-object v0, p0, Lapp/youssef/adhkar/Bridge;->act:Landroid/app/Activity;

    new-instance v1, Lapp/youssef/adhkar/Bridge$11;

    invoke-direct {v1, p0}, Lapp/youssef/adhkar/Bridge$11;-><init>(Lapp/youssef/adhkar/Bridge;)V

    invoke-virtual {v0, v1}, Landroid/app/Activity;->runOnUiThread(Ljava/lang/Runnable;)V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    :catchall_0
    return-void
.end method

.method public askYes()V
    .locals 2
    .annotation runtime Landroid/webkit/JavascriptInterface;
    .end annotation

    .line 221
    :try_start_0
    iget-object v0, p0, Lapp/youssef/adhkar/Bridge;->act:Landroid/app/Activity;

    instance-of v1, v0, Lapp/youssef/adhkar/AskActivity;

    if-eqz v1, :cond_0

    check-cast v0, Lapp/youssef/adhkar/AskActivity;

    invoke-virtual {v0}, Lapp/youssef/adhkar/AskActivity;->yes()V
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    :catch_0
    :cond_0
    return-void
.end method

.method public asset(Ljava/lang/String;)Ljava/lang/String;
    .locals 5
    .annotation runtime Landroid/webkit/JavascriptInterface;
    .end annotation

    const-string v0, "data/"

    const-string v1, ""

    if-eqz p1, :cond_2

    :try_start_0
    const-string v2, ".."

    .line 139
    invoke-virtual {p1, v2}, Ljava/lang/String;->indexOf(Ljava/lang/String;)I

    move-result v2

    if-gez v2, :cond_2

    const/16 v2, 0x2f

    invoke-virtual {p1, v2}, Ljava/lang/String;->indexOf(I)I

    move-result v2

    if-ltz v2, :cond_0

    goto :goto_1

    .line 140
    :cond_0
    iget-object v2, p0, Lapp/youssef/adhkar/Bridge;->act:Landroid/app/Activity;

    invoke-virtual {v2}, Landroid/app/Activity;->getAssets()Landroid/content/res/AssetManager;

    move-result-object v2

    new-instance v3, Ljava/lang/StringBuilder;

    invoke-direct {v3, v0}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    invoke-virtual {v3, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    invoke-virtual {v3}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    move-result-object p1

    invoke-virtual {v2, p1}, Landroid/content/res/AssetManager;->open(Ljava/lang/String;)Ljava/io/InputStream;

    move-result-object p1

    .line 141
    new-instance v0, Ljava/io/ByteArrayOutputStream;

    const/high16 v2, 0x100000

    invoke-direct {v0, v2}, Ljava/io/ByteArrayOutputStream;-><init>(I)V

    const/high16 v2, 0x10000

    new-array v2, v2, [B

    .line 143
    :goto_0
    invoke-virtual {p1, v2}, Ljava/io/InputStream;->read([B)I

    move-result v3

    if-lez v3, :cond_1

    const/4 v4, 0x0

    invoke-virtual {v0, v2, v4, v3}, Ljava/io/ByteArrayOutputStream;->write([BII)V

    goto :goto_0

    .line 144
    :cond_1
    invoke-virtual {p1}, Ljava/io/InputStream;->close()V

    const-string p1, "UTF-8"

    .line 145
    invoke-virtual {v0, p1}, Ljava/io/ByteArrayOutputStream;->toString(Ljava/lang/String;)Ljava/lang/String;

    move-result-object p1
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    return-object p1

    :catch_0
    :cond_2
    :goto_1
    return-object v1
.end method

.method public autoBackup(Ljava/lang/String;)Z
    .locals 3
    .annotation runtime Landroid/webkit/JavascriptInterface;
    .end annotation

    .line 394
    :try_start_0
    iget-object v0, p0, Lapp/youssef/adhkar/Bridge;->act:Landroid/app/Activity;

    const/4 v1, 0x0

    invoke-virtual {v0, v1}, Landroid/app/Activity;->getExternalFilesDir(Ljava/lang/String;)Ljava/io/File;

    move-result-object v0

    if-nez v0, :cond_0

    .line 395
    iget-object v0, p0, Lapp/youssef/adhkar/Bridge;->act:Landroid/app/Activity;

    invoke-virtual {v0}, Landroid/app/Activity;->getFilesDir()Ljava/io/File;

    move-result-object v0

    .line 396
    :cond_0
    invoke-virtual {v0}, Ljava/io/File;->exists()Z

    move-result v1

    if-nez v1, :cond_1

    invoke-virtual {v0}, Ljava/io/File;->mkdirs()Z

    .line 397
    :cond_1
    new-instance v1, Ljava/io/File;

    const-string v2, "adhkar-auto-backup.json"

    invoke-direct {v1, v0, v2}, Ljava/io/File;-><init>(Ljava/io/File;Ljava/lang/String;)V

    .line 398
    new-instance v0, Ljava/io/FileOutputStream;

    invoke-direct {v0, v1}, Ljava/io/FileOutputStream;-><init>(Ljava/io/File;)V

    const-string v1, "UTF-8"

    .line 399
    invoke-virtual {p1, v1}, Ljava/lang/String;->getBytes(Ljava/lang/String;)[B

    move-result-object p1

    invoke-virtual {v0, p1}, Ljava/io/FileOutputStream;->write([B)V

    .line 400
    invoke-virtual {v0}, Ljava/io/FileOutputStream;->close()V

    .line 401
    invoke-direct {p0}, Lapp/youssef/adhkar/Bridge;->sp()Landroid/content/SharedPreferences;

    move-result-object p1

    invoke-interface {p1}, Landroid/content/SharedPreferences;->edit()Landroid/content/SharedPreferences$Editor;

    move-result-object p1

    const-string v0, "lastAutoBackup"

    invoke-static {}, Ljava/lang/System;->currentTimeMillis()J

    move-result-wide v1

    invoke-interface {p1, v0, v1, v2}, Landroid/content/SharedPreferences$Editor;->putLong(Ljava/lang/String;J)Landroid/content/SharedPreferences$Editor;

    move-result-object p1

    invoke-interface {p1}, Landroid/content/SharedPreferences$Editor;->apply()V
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    const/4 p1, 0x1

    return p1

    :catch_0
    const/4 p1, 0x0

    return p1
.end method

.method public autoBackupState()Ljava/lang/String;
    .locals 8
    .annotation runtime Landroid/webkit/JavascriptInterface;
    .end annotation

    .line 408
    new-instance v0, Lorg/json/JSONObject;

    invoke-direct {v0}, Lorg/json/JSONObject;-><init>()V

    .line 410
    :try_start_0
    iget-object v1, p0, Lapp/youssef/adhkar/Bridge;->act:Landroid/app/Activity;

    const/4 v2, 0x0

    invoke-virtual {v1, v2}, Landroid/app/Activity;->getExternalFilesDir(Ljava/lang/String;)Ljava/io/File;

    move-result-object v1

    if-nez v1, :cond_0

    .line 411
    iget-object v1, p0, Lapp/youssef/adhkar/Bridge;->act:Landroid/app/Activity;

    invoke-virtual {v1}, Landroid/app/Activity;->getFilesDir()Ljava/io/File;

    move-result-object v1

    .line 412
    :cond_0
    new-instance v2, Ljava/io/File;

    const-string v3, "adhkar-auto-backup.json"

    invoke-direct {v2, v1, v3}, Ljava/io/File;-><init>(Ljava/io/File;Ljava/lang/String;)V

    const-string v1, "exists"

    .line 413
    invoke-virtual {v2}, Ljava/io/File;->exists()Z

    move-result v3

    invoke-virtual {v0, v1, v3}, Lorg/json/JSONObject;->put(Ljava/lang/String;Z)Lorg/json/JSONObject;

    const-string v1, "size"

    .line 414
    invoke-virtual {v2}, Ljava/io/File;->exists()Z

    move-result v3

    const-wide/16 v4, 0x0

    if-eqz v3, :cond_1

    invoke-virtual {v2}, Ljava/io/File;->length()J

    move-result-wide v6

    goto :goto_0

    :cond_1
    move-wide v6, v4

    :goto_0
    invoke-virtual {v0, v1, v6, v7}, Lorg/json/JSONObject;->put(Ljava/lang/String;J)Lorg/json/JSONObject;

    const-string v1, "ts"

    .line 415
    invoke-direct {p0}, Lapp/youssef/adhkar/Bridge;->sp()Landroid/content/SharedPreferences;

    move-result-object v3

    const-string v6, "lastAutoBackup"

    invoke-interface {v3, v6, v4, v5}, Landroid/content/SharedPreferences;->getLong(Ljava/lang/String;J)J

    move-result-wide v3

    invoke-virtual {v0, v1, v3, v4}, Lorg/json/JSONObject;->put(Ljava/lang/String;J)Lorg/json/JSONObject;

    const-string v1, "path"

    .line 416
    invoke-virtual {v2}, Ljava/io/File;->getAbsolutePath()Ljava/lang/String;

    move-result-object v2

    invoke-virtual {v0, v1, v2}, Lorg/json/JSONObject;->put(Ljava/lang/String;Ljava/lang/Object;)Lorg/json/JSONObject;
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 418
    :catch_0
    invoke-virtual {v0}, Lorg/json/JSONObject;->toString()Ljava/lang/String;

    move-result-object v0

    return-object v0
.end method

.method public backup()Ljava/lang/String;
    .locals 5
    .annotation runtime Landroid/webkit/JavascriptInterface;
    .end annotation

    .line 773
    new-instance v0, Lorg/json/JSONObject;

    invoke-direct {v0}, Lorg/json/JSONObject;-><init>()V

    :try_start_0
    const-string v1, "__app"

    const-string v2, "adhkar-youssef"

    .line 775
    invoke-virtual {v0, v1, v2}, Lorg/json/JSONObject;->put(Ljava/lang/String;Ljava/lang/Object;)Lorg/json/JSONObject;

    const-string v1, "__v"

    const/4 v2, 0x1

    .line 776
    invoke-virtual {v0, v1, v2}, Lorg/json/JSONObject;->put(Ljava/lang/String;I)Lorg/json/JSONObject;

    const-string v1, "__at"

    .line 777
    invoke-static {}, Ljava/lang/System;->currentTimeMillis()J

    move-result-wide v2

    invoke-virtual {v0, v1, v2, v3}, Lorg/json/JSONObject;->put(Ljava/lang/String;J)Lorg/json/JSONObject;

    .line 778
    invoke-direct {p0}, Lapp/youssef/adhkar/Bridge;->sp()Landroid/content/SharedPreferences;

    move-result-object v1

    invoke-interface {v1}, Landroid/content/SharedPreferences;->getAll()Ljava/util/Map;

    move-result-object v1

    .line 779
    invoke-interface {v1}, Ljava/util/Map;->entrySet()Ljava/util/Set;

    move-result-object v1

    invoke-interface {v1}, Ljava/util/Set;->iterator()Ljava/util/Iterator;

    move-result-object v1

    :goto_0
    invoke-interface {v1}, Ljava/util/Iterator;->hasNext()Z

    move-result v2

    if-eqz v2, :cond_3

    invoke-interface {v1}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    move-result-object v2

    check-cast v2, Ljava/util/Map$Entry;

    .line 780
    invoke-interface {v2}, Ljava/util/Map$Entry;->getValue()Ljava/lang/Object;

    move-result-object v3

    .line 781
    instance-of v4, v3, Ljava/lang/Boolean;

    if-eqz v4, :cond_0

    invoke-interface {v2}, Ljava/util/Map$Entry;->getKey()Ljava/lang/Object;

    move-result-object v2

    check-cast v2, Ljava/lang/String;

    check-cast v3, Ljava/lang/Boolean;

    invoke-virtual {v0, v2, v3}, Lorg/json/JSONObject;->put(Ljava/lang/String;Ljava/lang/Object;)Lorg/json/JSONObject;

    goto :goto_0

    .line 782
    :cond_0
    instance-of v4, v3, Ljava/lang/Float;

    if-eqz v4, :cond_1

    invoke-interface {v2}, Ljava/util/Map$Entry;->getKey()Ljava/lang/Object;

    move-result-object v2

    check-cast v2, Ljava/lang/String;

    check-cast v3, Ljava/lang/Float;

    invoke-virtual {v3}, Ljava/lang/Float;->doubleValue()D

    move-result-wide v3

    invoke-virtual {v0, v2, v3, v4}, Lorg/json/JSONObject;->put(Ljava/lang/String;D)Lorg/json/JSONObject;

    goto :goto_0

    .line 783
    :cond_1
    instance-of v4, v3, Ljava/lang/Integer;

    if-eqz v4, :cond_2

    invoke-interface {v2}, Ljava/util/Map$Entry;->getKey()Ljava/lang/Object;

    move-result-object v2

    check-cast v2, Ljava/lang/String;

    check-cast v3, Ljava/lang/Integer;

    invoke-virtual {v0, v2, v3}, Lorg/json/JSONObject;->put(Ljava/lang/String;Ljava/lang/Object;)Lorg/json/JSONObject;

    goto :goto_0

    .line 784
    :cond_2
    invoke-interface {v2}, Ljava/util/Map$Entry;->getKey()Ljava/lang/Object;

    move-result-object v2

    check-cast v2, Ljava/lang/String;

    invoke-static {v3}, Ljava/lang/String;->valueOf(Ljava/lang/Object;)Ljava/lang/String;

    move-result-object v3

    invoke-virtual {v0, v2, v3}, Lorg/json/JSONObject;->put(Ljava/lang/String;Ljava/lang/Object;)Lorg/json/JSONObject;
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    goto :goto_0

    .line 787
    :catch_0
    :cond_3
    invoke-virtual {v0}, Lorg/json/JSONObject;->toString()Ljava/lang/String;

    move-result-object v0

    return-object v0
.end method

.method public bookCancel(Ljava/lang/String;)V
    .locals 2
    .annotation runtime Landroid/webkit/JavascriptInterface;
    .end annotation

    .line 1522
    sget-object v0, Lapp/youssef/adhkar/Bridge;->BOOKDL:Ljava/util/Map;

    invoke-static {p1}, Lapp/youssef/adhkar/Bridge;->safeId(Ljava/lang/String;)Ljava/lang/String;

    move-result-object p1

    invoke-interface {v0, p1}, Ljava/util/Map;->get(Ljava/lang/Object;)Ljava/lang/Object;

    move-result-object p1

    check-cast p1, [Z

    if-eqz p1, :cond_0

    const/4 v0, 0x0

    const/4 v1, 0x1

    .line 1523
    aput-boolean v1, p1, v0

    :cond_0
    return-void
.end method

.method public bookDelete(Ljava/lang/String;)V
    .locals 7
    .annotation runtime Landroid/webkit/JavascriptInterface;
    .end annotation

    .line 1601
    :try_start_0
    invoke-static {p1}, Lapp/youssef/adhkar/Bridge;->safeId(Ljava/lang/String;)Ljava/lang/String;

    move-result-object p1

    .line 1602
    new-instance v0, Ljava/io/File;

    invoke-direct {p0}, Lapp/youssef/adhkar/Bridge;->bookDir()Ljava/io/File;

    move-result-object v1

    new-instance v2, Ljava/lang/StringBuilder;

    invoke-direct {v2}, Ljava/lang/StringBuilder;-><init>()V

    invoke-virtual {v2, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    const-string v3, ".pdf"

    invoke-virtual {v2, v3}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    invoke-virtual {v2}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    move-result-object v2

    invoke-direct {v0, v1, v2}, Ljava/io/File;-><init>(Ljava/io/File;Ljava/lang/String;)V

    .line 1603
    invoke-virtual {v0}, Ljava/io/File;->exists()Z

    move-result v1

    if-eqz v1, :cond_0

    invoke-virtual {v0}, Ljava/io/File;->delete()Z

    .line 1604
    :cond_0
    new-instance v0, Ljava/io/File;

    invoke-direct {p0}, Lapp/youssef/adhkar/Bridge;->bookDir()Ljava/io/File;

    move-result-object v1

    new-instance v2, Ljava/lang/StringBuilder;

    invoke-direct {v2}, Ljava/lang/StringBuilder;-><init>()V

    invoke-virtual {v2, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    const-string v3, ".pdf.part"

    invoke-virtual {v2, v3}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    invoke-virtual {v2}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    move-result-object v2

    invoke-direct {v0, v1, v2}, Ljava/io/File;-><init>(Ljava/io/File;Ljava/lang/String;)V

    .line 1605
    invoke-virtual {v0}, Ljava/io/File;->exists()Z

    move-result v1

    if-eqz v1, :cond_1

    invoke-virtual {v0}, Ljava/io/File;->delete()Z

    .line 1606
    :cond_1
    invoke-direct {p0}, Lapp/youssef/adhkar/Bridge;->pageDir()Ljava/io/File;

    move-result-object v0

    invoke-virtual {v0}, Ljava/io/File;->listFiles()[Ljava/io/File;

    move-result-object v0

    if-eqz v0, :cond_3

    .line 1607
    array-length v1, v0

    const/4 v2, 0x0

    :goto_0
    if-ge v2, v1, :cond_3

    aget-object v3, v0, v2

    invoke-virtual {v3}, Ljava/io/File;->getName()Ljava/lang/String;

    move-result-object v4

    new-instance v5, Ljava/lang/StringBuilder;

    invoke-direct {v5}, Ljava/lang/StringBuilder;-><init>()V

    const-string v6, "bk-"

    invoke-virtual {v5, v6}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    invoke-virtual {v5, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    const-string v6, "-"

    invoke-virtual {v5, v6}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    invoke-virtual {v5}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    move-result-object v5

    invoke-virtual {v4, v5}, Ljava/lang/String;->startsWith(Ljava/lang/String;)Z

    move-result v4

    if-eqz v4, :cond_2

    invoke-virtual {v3}, Ljava/io/File;->delete()Z
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    :cond_2
    add-int/lit8 v2, v2, 0x1

    goto :goto_0

    :catchall_0
    :cond_3
    return-void
.end method

.method public bookDownload(Ljava/lang/String;Ljava/lang/String;)V
    .locals 3
    .annotation runtime Landroid/webkit/JavascriptInterface;
    .end annotation

    .line 1540
    :try_start_0
    invoke-static {p2}, Lapp/youssef/adhkar/Bridge;->safeId(Ljava/lang/String;)Ljava/lang/String;

    move-result-object p2

    const/4 v0, 0x1

    new-array v0, v0, [Z

    const/4 v1, 0x0

    aput-boolean v1, v0, v1

    .line 1542
    sget-object v1, Lapp/youssef/adhkar/Bridge;->BOOKDL:Ljava/util/Map;

    invoke-interface {v1, p2, v0}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 1543
    new-instance v1, Ljava/lang/Thread;

    new-instance v2, Lapp/youssef/adhkar/Bridge$27;

    invoke-direct {v2, p0, p2, p1, v0}, Lapp/youssef/adhkar/Bridge$27;-><init>(Lapp/youssef/adhkar/Bridge;Ljava/lang/String;Ljava/lang/String;[Z)V

    invoke-direct {v1, v2}, Ljava/lang/Thread;-><init>(Ljava/lang/Runnable;)V

    .line 1595
    invoke-virtual {v1}, Ljava/lang/Thread;->start()V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    :catchall_0
    return-void
.end method

.method public bookPage(Ljava/lang/String;I)Ljava/lang/String;
    .locals 9
    .annotation runtime Landroid/webkit/JavascriptInterface;
    .end annotation

    const-string v0, ""

    const-string v1, "content://app.youssef.adhkar.img/"

    const-string v2, "bk-"

    .line 1614
    :try_start_0
    invoke-static {p1}, Lapp/youssef/adhkar/Bridge;->safeId(Ljava/lang/String;)Ljava/lang/String;

    move-result-object p1

    .line 1615
    new-instance v3, Ljava/io/File;

    invoke-direct {p0}, Lapp/youssef/adhkar/Bridge;->bookDir()Ljava/io/File;

    move-result-object v4

    new-instance v5, Ljava/lang/StringBuilder;

    invoke-direct {v5}, Ljava/lang/StringBuilder;-><init>()V

    invoke-virtual {v5, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    const-string v6, ".pdf"

    invoke-virtual {v5, v6}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    invoke-virtual {v5}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    move-result-object v5

    invoke-direct {v3, v4, v5}, Ljava/io/File;-><init>(Ljava/io/File;Ljava/lang/String;)V

    .line 1616
    invoke-virtual {v3}, Ljava/io/File;->exists()Z

    move-result v4

    if-nez v4, :cond_0

    return-object v0

    .line 1617
    :cond_0
    new-instance v4, Ljava/io/File;

    invoke-direct {p0}, Lapp/youssef/adhkar/Bridge;->pageDir()Ljava/io/File;

    move-result-object v5

    new-instance v6, Ljava/lang/StringBuilder;

    invoke-direct {v6, v2}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    invoke-virtual {v6, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    const-string p1, "-"

    invoke-virtual {v6, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    invoke-virtual {v6, p2}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    const-string p1, ".png"

    invoke-virtual {v6, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    invoke-virtual {v6}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    move-result-object p1

    invoke-direct {v4, v5, p1}, Ljava/io/File;-><init>(Ljava/io/File;Ljava/lang/String;)V

    .line 1618
    invoke-virtual {v4}, Ljava/io/File;->exists()Z

    move-result p1

    if-eqz p1, :cond_1

    invoke-virtual {v4}, Ljava/io/File;->length()J

    move-result-wide v5

    const-wide/16 v7, 0x320

    cmp-long p1, v5, v7

    if-gez p1, :cond_3

    :cond_1
    const/high16 p1, 0x10000000

    .line 1619
    invoke-static {v3, p1}, Landroid/os/ParcelFileDescriptor;->open(Ljava/io/File;I)Landroid/os/ParcelFileDescriptor;

    move-result-object p1

    .line 1620
    new-instance v2, Landroid/graphics/pdf/PdfRenderer;

    invoke-direct {v2, p1}, Landroid/graphics/pdf/PdfRenderer;-><init>(Landroid/os/ParcelFileDescriptor;)V

    if-ltz p2, :cond_4

    .line 1621
    invoke-virtual {v2}, Landroid/graphics/pdf/PdfRenderer;->getPageCount()I

    move-result v3

    if-lt p2, v3, :cond_2

    goto :goto_0

    .line 1622
    :cond_2
    invoke-virtual {v2, p2}, Landroid/graphics/pdf/PdfRenderer;->openPage(I)Landroid/graphics/pdf/PdfRenderer$Page;

    move-result-object p2

    const/16 v3, 0x44c

    int-to-double v5, v3

    .line 1624
    invoke-virtual {p2}, Landroid/graphics/pdf/PdfRenderer$Page;->getHeight()I

    move-result v7

    int-to-double v7, v7

    mul-double/2addr v5, v7

    invoke-virtual {p2}, Landroid/graphics/pdf/PdfRenderer$Page;->getWidth()I

    move-result v7

    int-to-double v7, v7

    div-double/2addr v5, v7

    invoke-static {v5, v6}, Ljava/lang/Math;->round(D)J

    move-result-wide v5

    const-wide/16 v7, 0x1

    invoke-static {v7, v8, v5, v6}, Ljava/lang/Math;->max(JJ)J

    move-result-wide v5

    long-to-int v5, v5

    .line 1625
    sget-object v6, Landroid/graphics/Bitmap$Config;->ARGB_8888:Landroid/graphics/Bitmap$Config;

    invoke-static {v3, v5, v6}, Landroid/graphics/Bitmap;->createBitmap(IILandroid/graphics/Bitmap$Config;)Landroid/graphics/Bitmap;

    move-result-object v3

    const/4 v5, -0x1

    .line 1626
    invoke-virtual {v3, v5}, Landroid/graphics/Bitmap;->eraseColor(I)V

    const/4 v5, 0x1

    const/4 v6, 0x0

    .line 1627
    invoke-virtual {p2, v3, v6, v6, v5}, Landroid/graphics/pdf/PdfRenderer$Page;->render(Landroid/graphics/Bitmap;Landroid/graphics/Rect;Landroid/graphics/Matrix;I)V

    .line 1628
    invoke-virtual {p2}, Landroid/graphics/pdf/PdfRenderer$Page;->close()V

    invoke-virtual {v2}, Landroid/graphics/pdf/PdfRenderer;->close()V

    invoke-virtual {p1}, Landroid/os/ParcelFileDescriptor;->close()V

    .line 1629
    new-instance p1, Ljava/io/FileOutputStream;

    invoke-direct {p1, v4}, Ljava/io/FileOutputStream;-><init>(Ljava/io/File;)V

    .line 1630
    sget-object p2, Landroid/graphics/Bitmap$CompressFormat;->PNG:Landroid/graphics/Bitmap$CompressFormat;

    const/16 v2, 0x58

    invoke-virtual {v3, p2, v2, p1}, Landroid/graphics/Bitmap;->compress(Landroid/graphics/Bitmap$CompressFormat;ILjava/io/OutputStream;)Z

    .line 1631
    invoke-virtual {p1}, Ljava/io/FileOutputStream;->close()V

    .line 1632
    invoke-virtual {v3}, Landroid/graphics/Bitmap;->recycle()V

    .line 1634
    :cond_3
    invoke-virtual {v4}, Ljava/io/File;->getName()Ljava/lang/String;

    move-result-object p1

    new-instance p2, Ljava/lang/StringBuilder;

    invoke-direct {p2, v1}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    invoke-virtual {p2, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    invoke-virtual {p2}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    move-result-object p1

    return-object p1

    .line 1621
    :cond_4
    :goto_0
    invoke-virtual {v2}, Landroid/graphics/pdf/PdfRenderer;->close()V

    invoke-virtual {p1}, Landroid/os/ParcelFileDescriptor;->close()V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    :catchall_0
    return-object v0
.end method

.method public bookState(Ljava/lang/String;)Ljava/lang/String;
    .locals 8
    .annotation runtime Landroid/webkit/JavascriptInterface;
    .end annotation

    .line 1504
    new-instance v0, Lorg/json/JSONObject;

    invoke-direct {v0}, Lorg/json/JSONObject;-><init>()V

    .line 1506
    :try_start_0
    invoke-static {p1}, Lapp/youssef/adhkar/Bridge;->safeId(Ljava/lang/String;)Ljava/lang/String;

    move-result-object p1

    .line 1507
    new-instance v1, Ljava/io/File;

    invoke-direct {p0}, Lapp/youssef/adhkar/Bridge;->bookDir()Ljava/io/File;

    move-result-object v2

    new-instance v3, Ljava/lang/StringBuilder;

    invoke-direct {v3}, Ljava/lang/StringBuilder;-><init>()V

    invoke-virtual {v3, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    const-string v4, ".pdf"

    invoke-virtual {v3, v4}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    invoke-virtual {v3}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    move-result-object v3

    invoke-direct {v1, v2, v3}, Ljava/io/File;-><init>(Ljava/io/File;Ljava/lang/String;)V

    .line 1508
    invoke-virtual {v1}, Ljava/io/File;->exists()Z

    move-result v2

    const/4 v3, 0x0

    if-eqz v2, :cond_0

    invoke-virtual {v1}, Ljava/io/File;->length()J

    move-result-wide v4

    const-wide/16 v6, 0x4e20

    cmp-long v2, v4, v6

    if-lez v2, :cond_0

    const/4 v2, 0x1

    goto :goto_0

    :cond_0
    move v2, v3

    :goto_0
    const-string v4, "dl"

    .line 1509
    invoke-virtual {v0, v4, v2}, Lorg/json/JSONObject;->put(Ljava/lang/String;Z)Lorg/json/JSONObject;

    const-string v4, "pages"

    if-eqz v2, :cond_1

    .line 1510
    invoke-direct {p0, v1}, Lapp/youssef/adhkar/Bridge;->countPages(Ljava/io/File;)I

    move-result v3

    :cond_1
    invoke-virtual {v0, v4, v3}, Lorg/json/JSONObject;->put(Ljava/lang/String;I)Lorg/json/JSONObject;

    .line 1511
    new-instance v1, Ljava/io/File;

    invoke-direct {p0}, Lapp/youssef/adhkar/Bridge;->bookDir()Ljava/io/File;

    move-result-object v2

    new-instance v3, Ljava/lang/StringBuilder;

    invoke-direct {v3}, Ljava/lang/StringBuilder;-><init>()V

    invoke-virtual {v3, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    const-string p1, ".pdf.part"

    invoke-virtual {v3, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    invoke-virtual {v3}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    move-result-object p1

    invoke-direct {v1, v2, p1}, Ljava/io/File;-><init>(Ljava/io/File;Ljava/lang/String;)V

    const-string p1, "part"

    .line 1512
    invoke-virtual {v1}, Ljava/io/File;->exists()Z

    move-result v2

    if-eqz v2, :cond_2

    invoke-virtual {v1}, Ljava/io/File;->length()J

    move-result-wide v1

    goto :goto_1

    :cond_2
    const-wide/16 v1, 0x0

    :goto_1
    invoke-virtual {v0, p1, v1, v2}, Lorg/json/JSONObject;->put(Ljava/lang/String;J)Lorg/json/JSONObject;
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 1514
    :catchall_0
    invoke-virtual {v0}, Lorg/json/JSONObject;->toString()Ljava/lang/String;

    move-result-object p1

    return-object p1
.end method

.method public canInstallApk()Z
    .locals 1
    .annotation runtime Landroid/webkit/JavascriptInterface;
    .end annotation

    .line 1780
    iget-object v0, p0, Lapp/youssef/adhkar/Bridge;->act:Landroid/app/Activity;

    invoke-static {v0}, Lapp/youssef/adhkar/Updates;->canInstall(Landroid/app/Activity;)Z

    move-result v0

    return v0
.end method

.method public checkPin(Ljava/lang/String;)Z
    .locals 9
    .annotation runtime Landroid/webkit/JavascriptInterface;
    .end annotation

    const/4 v0, 0x0

    .line 376
    :try_start_0
    invoke-direct {p0}, Lapp/youssef/adhkar/Bridge;->sp()Landroid/content/SharedPreferences;

    move-result-object v1

    const-string v2, "lockPin"

    const-string v3, ""

    invoke-interface {v1, v2, v3}, Landroid/content/SharedPreferences;->getString(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    move-result-object v1

    .line 377
    invoke-virtual {v1}, Ljava/lang/String;->length()I

    move-result v2

    const/4 v3, 0x1

    if-nez v2, :cond_0

    return v3

    :cond_0
    const-string v2, "SHA-256"

    .line 378
    invoke-static {v2}, Ljava/security/MessageDigest;->getInstance(Ljava/lang/String;)Ljava/security/MessageDigest;

    move-result-object v2

    const-string v4, "UTF-8"

    .line 379
    invoke-virtual {p1, v4}, Ljava/lang/String;->getBytes(Ljava/lang/String;)[B

    move-result-object p1

    invoke-virtual {v2, p1}, Ljava/security/MessageDigest;->digest([B)[B

    move-result-object p1

    .line 380
    new-instance v2, Ljava/lang/StringBuilder;

    invoke-direct {v2}, Ljava/lang/StringBuilder;-><init>()V

    .line 381
    array-length v4, p1

    move v5, v0

    :goto_0
    if-ge v5, v4, :cond_1

    aget-byte v6, p1, v5

    const-string v7, "%02x"

    new-array v8, v3, [Ljava/lang/Object;

    invoke-static {v6}, Ljava/lang/Byte;->valueOf(B)Ljava/lang/Byte;

    move-result-object v6

    aput-object v6, v8, v0

    invoke-static {v7, v8}, Ljava/lang/String;->format(Ljava/lang/String;[Ljava/lang/Object;)Ljava/lang/String;

    move-result-object v6

    invoke-virtual {v2, v6}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    add-int/lit8 v5, v5, 0x1

    goto :goto_0

    .line 382
    :cond_1
    invoke-virtual {v2}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    move-result-object p1

    invoke-virtual {v1, p1}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    move-result p1

    if-eqz p1, :cond_2

    .line 383
    iget-object v1, p0, Lapp/youssef/adhkar/Bridge;->act:Landroid/app/Activity;

    invoke-static {v1}, Lapp/youssef/adhkar/V11;->onRightPin(Landroid/content/Context;)V

    goto :goto_1

    :cond_2
    iget-object v1, p0, Lapp/youssef/adhkar/Bridge;->act:Landroid/app/Activity;

    invoke-static {v1}, Lapp/youssef/adhkar/V11;->onWrongPin(Landroid/content/Context;)V
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    :goto_1
    return p1

    :catch_0
    return v0
.end method

.method public checkUpdate(Ljava/lang/String;)V
    .locals 1
    .annotation runtime Landroid/webkit/JavascriptInterface;
    .end annotation

    .line 1771
    :try_start_0
    iget-object v0, p0, Lapp/youssef/adhkar/Bridge;->act:Landroid/app/Activity;

    invoke-static {v0, p1}, Lapp/youssef/adhkar/Updates;->check(Landroid/app/Activity;Ljava/lang/String;)V
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    :catch_0
    return-void
.end method

.method public clearSecLog()V
    .locals 3
    .annotation runtime Landroid/webkit/JavascriptInterface;
    .end annotation

    .line 439
    :try_start_0
    invoke-direct {p0}, Lapp/youssef/adhkar/Bridge;->sp()Landroid/content/SharedPreferences;

    move-result-object v0

    invoke-interface {v0}, Landroid/content/SharedPreferences;->edit()Landroid/content/SharedPreferences$Editor;

    move-result-object v0

    const-string v1, "secLog"

    const-string v2, "[]"

    invoke-interface {v0, v1, v2}, Landroid/content/SharedPreferences$Editor;->putString(Ljava/lang/String;Ljava/lang/String;)Landroid/content/SharedPreferences$Editor;

    move-result-object v0

    const-string v1, "failStreak"

    const/4 v2, 0x0

    invoke-interface {v0, v1, v2}, Landroid/content/SharedPreferences$Editor;->putInt(Ljava/lang/String;I)Landroid/content/SharedPreferences$Editor;

    move-result-object v0

    invoke-interface {v0}, Landroid/content/SharedPreferences$Editor;->apply()V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    :catchall_0
    return-void
.end method

.method public closeAdhanScreen()V
    .locals 2
    .annotation runtime Landroid/webkit/JavascriptInterface;
    .end annotation

    .line 304
    :try_start_0
    iget-object v0, p0, Lapp/youssef/adhkar/Bridge;->act:Landroid/app/Activity;

    instance-of v1, v0, Lapp/youssef/adhkar/AdhanActivity;

    if-eqz v1, :cond_0

    check-cast v0, Lapp/youssef/adhkar/AdhanActivity;

    invoke-virtual {v0}, Lapp/youssef/adhkar/AdhanActivity;->closeAdhan()V
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    :catch_0
    :cond_0
    return-void
.end method

.method public compass(Z)V
    .locals 2
    .annotation runtime Landroid/webkit/JavascriptInterface;
    .end annotation

    .line 902
    iget-object v0, p0, Lapp/youssef/adhkar/Bridge;->act:Landroid/app/Activity;

    new-instance v1, Lapp/youssef/adhkar/Bridge$23;

    invoke-direct {v1, p0, p1}, Lapp/youssef/adhkar/Bridge$23;-><init>(Lapp/youssef/adhkar/Bridge;Z)V

    invoke-virtual {v0, v1}, Landroid/app/Activity;->runOnUiThread(Ljava/lang/Runnable;)V

    return-void
.end method

.method public copyText(Ljava/lang/String;)V
    .locals 2
    .annotation runtime Landroid/webkit/JavascriptInterface;
    .end annotation

    .line 822
    :try_start_0
    iget-object v0, p0, Lapp/youssef/adhkar/Bridge;->act:Landroid/app/Activity;

    const-string v1, "clipboard"

    invoke-virtual {v0, v1}, Landroid/app/Activity;->getSystemService(Ljava/lang/String;)Ljava/lang/Object;

    move-result-object v0

    check-cast v0, Landroid/content/ClipboardManager;

    const-string v1, "Sakinah"

    .line 823
    invoke-static {v1, p1}, Landroid/content/ClipData;->newPlainText(Ljava/lang/CharSequence;Ljava/lang/CharSequence;)Landroid/content/ClipData;

    move-result-object p1

    invoke-virtual {v0, p1}, Landroid/content/ClipboardManager;->setPrimaryClip(Landroid/content/ClipData;)V
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    :catch_0
    return-void
.end method

.method public deviceLoc()V
    .locals 2
    .annotation runtime Landroid/webkit/JavascriptInterface;
    .end annotation

    .line 692
    :try_start_0
    iget-object v0, p0, Lapp/youssef/adhkar/Bridge;->act:Landroid/app/Activity;

    new-instance v1, Lapp/youssef/adhkar/Bridge$16;

    invoke-direct {v1, p0}, Lapp/youssef/adhkar/Bridge$16;-><init>(Lapp/youssef/adhkar/Bridge;)V

    invoke-virtual {v0, v1}, Landroid/app/Activity;->runOnUiThread(Ljava/lang/Runnable;)V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    :catchall_0
    return-void
.end method

.method public dlDelete(Ljava/lang/String;)V
    .locals 2
    .annotation runtime Landroid/webkit/JavascriptInterface;
    .end annotation

    if-eqz p1, :cond_1

    const/16 v0, 0x2f

    .line 210
    :try_start_0
    invoke-virtual {p1, v0}, Ljava/lang/String;->indexOf(I)I

    move-result v0

    if-gez v0, :cond_1

    const-string v0, ".."

    invoke-virtual {p1, v0}, Ljava/lang/String;->indexOf(Ljava/lang/String;)I

    move-result v0

    if-ltz v0, :cond_0

    goto :goto_0

    .line 211
    :cond_0
    new-instance v0, Ljava/io/File;

    invoke-direct {p0}, Lapp/youssef/adhkar/Bridge;->audioDir()Ljava/io/File;

    move-result-object v1

    invoke-direct {v0, v1, p1}, Ljava/io/File;-><init>(Ljava/io/File;Ljava/lang/String;)V

    invoke-virtual {v0}, Ljava/io/File;->delete()Z
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    :catch_0
    :cond_1
    :goto_0
    return-void
.end method

.method public freeSpace()Ljava/lang/String;
    .locals 4
    .annotation runtime Landroid/webkit/JavascriptInterface;
    .end annotation

    const-string v0, ""

    :try_start_0
    iget-object v1, p0, Lapp/youssef/adhkar/Bridge;->act:Landroid/app/Activity;

    if-eqz v1, :try_end_0

    new-instance v2, Landroid/os/StatFs;

    invoke-virtual {v1}, Landroid/app/Activity;->getFilesDir()Ljava/io/File;

    move-result-object v1

    invoke-virtual {v1}, Ljava/io/File;->getAbsolutePath()Ljava/lang/String;

    move-result-object v1

    invoke-direct {v2, v1}, Landroid/os/StatFs;-><init>(Ljava/lang/String;)V

    invoke-virtual {v2}, Landroid/os/StatFs;->getAvailableBytes()J

    move-result-wide v2

    invoke-static {v2, v3}, Ljava/lang/String;->valueOf(J)Ljava/lang/String;

    move-result-object v0
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    :catch_0
    return-object v0
.end method

.method public keepOn(Z)V
    .locals 3
    .annotation runtime Landroid/webkit/JavascriptInterface;
    .end annotation

    :try_start_0
    iget-object v0, p0, Lapp/youssef/adhkar/Bridge;->act:Landroid/app/Activity;

    if-nez v0, :try_end_0

    const/16 v1, 0x80

    invoke-virtual {v0}, Landroid/app/Activity;->getWindow()Landroid/view/Window;

    move-result-object v2

    if-eqz p1, :cond_0

    invoke-virtual {v2, v1}, Landroid/view/Window;->addFlags(I)V

    goto :try_end_0

    :cond_0
    invoke-virtual {v2, v1}, Landroid/view/Window;->clearFlags(I)V
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    return-void

    :catch_0
    return-void
.end method

.method public dlHas(Ljava/lang/String;)Ljava/lang/String;
    .locals 6
    .annotation runtime Landroid/webkit/JavascriptInterface;
    .end annotation

    const-string v0, ""

    if-eqz p1, :cond_1

    const/16 v1, 0x2f

    .line 158
    :try_start_0
    invoke-virtual {p1, v1}, Ljava/lang/String;->indexOf(I)I

    move-result v1

    if-gez v1, :cond_1

    const-string v1, ".."

    invoke-virtual {p1, v1}, Ljava/lang/String;->indexOf(Ljava/lang/String;)I

    move-result v1

    if-ltz v1, :cond_0

    goto :goto_0

    .line 159
    :cond_0
    new-instance v1, Ljava/io/File;

    invoke-direct {p0}, Lapp/youssef/adhkar/Bridge;->audioDir()Ljava/io/File;

    move-result-object v2

    invoke-direct {v1, v2, p1}, Ljava/io/File;-><init>(Ljava/io/File;Ljava/lang/String;)V

    .line 160
    invoke-virtual {v1}, Ljava/io/File;->exists()Z

    move-result p1

    if-eqz p1, :cond_1

    invoke-virtual {v1}, Ljava/io/File;->length()J

    move-result-wide v2

    const-wide/32 v4, 0x0

    cmp-long p1, v2, v4

    if-lez p1, :cond_1

    invoke-virtual {v1}, Ljava/io/File;->getAbsolutePath()Ljava/lang/String;

    move-result-object v0
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    :catch_0
    :cond_1
    :goto_0
    return-object v0
.end method

.method public dlStart(Ljava/lang/String;Ljava/lang/String;)V
    .locals 2
    .annotation runtime Landroid/webkit/JavascriptInterface;
    .end annotation

    if-eqz p2, :cond_3

    const/16 v0, 0x2f

    .line 167
    :try_start_0
    invoke-virtual {p2, v0}, Ljava/lang/String;->indexOf(I)I

    move-result v0

    if-gez v0, :cond_3

    const-string v0, ".."

    invoke-virtual {p2, v0}, Ljava/lang/String;->indexOf(Ljava/lang/String;)I

    move-result v0

    if-gez v0, :cond_3

    if-eqz p1, :cond_3

    const-string v0, "https://"

    invoke-virtual {p1, v0}, Ljava/lang/String;->startsWith(Ljava/lang/String;)Z

    move-result v0

    if-nez v0, :cond_0

    goto :goto_0

    .line 168
    :cond_0
    sget-object v0, Lapp/youssef/adhkar/Bridge;->DL:Ljava/util/concurrent/ConcurrentHashMap;

    invoke-virtual {v0, p2}, Ljava/util/concurrent/ConcurrentHashMap;->containsKey(Ljava/lang/Object;)Z

    move-result v1

    if-eqz v1, :cond_1

    return-void

    .line 169
    :cond_1
    invoke-virtual {p0, p2}, Lapp/youssef/adhkar/Bridge;->dlHas(Ljava/lang/String;)Ljava/lang/String;

    move-result-object v1

    invoke-virtual {v1}, Ljava/lang/String;->length()I

    move-result v1

    if-lez v1, :cond_2

    return-void

    :cond_2
    const/4 v1, 0x0

    .line 170
    invoke-static {v1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    move-result-object v1

    invoke-virtual {v0, p2, v1}, Ljava/util/concurrent/ConcurrentHashMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 171
    sget-object v0, Lapp/youssef/adhkar/Bridge;->dlPool:Ljava/util/concurrent/ExecutorService;

    new-instance v1, Lapp/youssef/adhkar/Bridge$6;

    invoke-direct {v1, p0, p2, p1}, Lapp/youssef/adhkar/Bridge$6;-><init>(Lapp/youssef/adhkar/Bridge;Ljava/lang/String;Ljava/lang/String;)V

    invoke-interface {v0, v1}, Ljava/util/concurrent/ExecutorService;->execute(Ljava/lang/Runnable;)V
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    :catch_0
    :cond_3
    :goto_0
    return-void
.end method

.method public dlStatus()Ljava/lang/String;
    .locals 6
    .annotation runtime Landroid/webkit/JavascriptInterface;
    .end annotation

    .line 201
    :try_start_0
    new-instance v0, Lorg/json/JSONArray;

    invoke-direct {v0}, Lorg/json/JSONArray;-><init>()V

    .line 202
    sget-object v1, Lapp/youssef/adhkar/Bridge;->DL:Ljava/util/concurrent/ConcurrentHashMap;

    invoke-virtual {v1}, Ljava/util/concurrent/ConcurrentHashMap;->entrySet()Ljava/util/Set;

    move-result-object v1

    invoke-interface {v1}, Ljava/util/Set;->iterator()Ljava/util/Iterator;

    move-result-object v1

    :goto_0
    invoke-interface {v1}, Ljava/util/Iterator;->hasNext()Z

    move-result v2

    if-eqz v2, :cond_0

    invoke-interface {v1}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    move-result-object v2

    check-cast v2, Ljava/util/Map$Entry;

    new-instance v3, Lorg/json/JSONObject;

    invoke-direct {v3}, Lorg/json/JSONObject;-><init>()V

    const-string v4, "name"

    invoke-interface {v2}, Ljava/util/Map$Entry;->getKey()Ljava/lang/Object;

    move-result-object v5

    invoke-virtual {v3, v4, v5}, Lorg/json/JSONObject;->put(Ljava/lang/String;Ljava/lang/Object;)Lorg/json/JSONObject;

    const-string v4, "pct"

    invoke-interface {v2}, Ljava/util/Map$Entry;->getValue()Ljava/lang/Object;

    move-result-object v2

    invoke-virtual {v3, v4, v2}, Lorg/json/JSONObject;->put(Ljava/lang/String;Ljava/lang/Object;)Lorg/json/JSONObject;

    invoke-virtual {v0, v3}, Lorg/json/JSONArray;->put(Ljava/lang/Object;)Lorg/json/JSONArray;

    goto :goto_0

    .line 203
    :cond_0
    new-instance v1, Lorg/json/JSONObject;

    invoke-direct {v1}, Lorg/json/JSONObject;-><init>()V

    const-string v2, "active"

    invoke-virtual {v1, v2, v0}, Lorg/json/JSONObject;->put(Ljava/lang/String;Ljava/lang/Object;)Lorg/json/JSONObject;

    invoke-virtual {v1}, Lorg/json/JSONObject;->toString()Ljava/lang/String;

    move-result-object v0
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    return-object v0

    :catch_0
    const-string v0, "{}"

    return-object v0
.end method

.method public dndGranted()Z
    .locals 3
    .annotation runtime Landroid/webkit/JavascriptInterface;
    .end annotation

    const/4 v0, 0x0

    .line 45
    :try_start_0
    iget-object v1, p0, Lapp/youssef/adhkar/Bridge;->act:Landroid/app/Activity;

    const-string v2, "notification"

    invoke-virtual {v1, v2}, Landroid/app/Activity;->getSystemService(Ljava/lang/String;)Ljava/lang/Object;

    move-result-object v1

    check-cast v1, Landroid/app/NotificationManager;

    if-eqz v1, :cond_0

    .line 46
    invoke-virtual {v1}, Landroid/app/NotificationManager;->isNotificationPolicyAccessGranted()Z

    move-result v1
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    if-eqz v1, :cond_0

    const/4 v0, 0x1

    :catch_0
    :cond_0
    return v0
.end method

.method public downloadUpdate(Ljava/lang/String;Ljava/lang/String;)V
    .locals 1
    .annotation runtime Landroid/webkit/JavascriptInterface;
    .end annotation

    .line 1774
    :try_start_0
    iget-object v0, p0, Lapp/youssef/adhkar/Bridge;->act:Landroid/app/Activity;

    invoke-static {v0, p1, p2}, Lapp/youssef/adhkar/Updates;->download(Landroid/app/Activity;Ljava/lang/String;Ljava/lang/String;)V
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    :catch_0
    return-void
.end method

.method public focusGranted()Z
    .locals 1
    .annotation runtime Landroid/webkit/JavascriptInterface;
    .end annotation

    .line 451
    iget-object v0, p0, Lapp/youssef/adhkar/Bridge;->act:Landroid/app/Activity;

    invoke-static {v0}, Lapp/youssef/adhkar/V11;->focusGranted(Landroid/content/Context;)Z

    move-result v0

    return v0
.end method

.method public getBool(Ljava/lang/String;Z)Z
    .locals 1
    .annotation runtime Landroid/webkit/JavascriptInterface;
    .end annotation

    .line 537
    :try_start_0
    invoke-direct {p0}, Lapp/youssef/adhkar/Bridge;->sp()Landroid/content/SharedPreferences;

    move-result-object v0

    invoke-static {v0, p1, p2}, Lapp/youssef/adhkar/Prefs;->bool(Landroid/content/SharedPreferences;Ljava/lang/String;Z)Z

    move-result p1
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    return p1

    :catch_0
    return p2
.end method

.method public immersive(Z)V
    .locals 2
    .annotation runtime Landroid/webkit/JavascriptInterface;
    .end annotation

    .line 229
    iget-object v0, p0, Lapp/youssef/adhkar/Bridge;->act:Landroid/app/Activity;

    new-instance v1, Lapp/youssef/adhkar/Bridge$7;

    invoke-direct {v1, p0, p1}, Lapp/youssef/adhkar/Bridge$7;-><init>(Lapp/youssef/adhkar/Bridge;Z)V

    invoke-virtual {v0, v1}, Landroid/app/Activity;->runOnUiThread(Ljava/lang/Runnable;)V

    return-void
.end method

.method public installUpdate()V
    .locals 1
    .annotation runtime Landroid/webkit/JavascriptInterface;
    .end annotation

    .line 1777
    :try_start_0
    iget-object v0, p0, Lapp/youssef/adhkar/Bridge;->act:Landroid/app/Activity;

    invoke-static {v0}, Lapp/youssef/adhkar/Updates;->install(Landroid/app/Activity;)V
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    :catch_0
    return-void
.end method

.method public keepAliveOn()Z
    .locals 3
    .annotation runtime Landroid/webkit/JavascriptInterface;
    .end annotation

    const/4 v0, 0x1

    .line 327
    :try_start_0
    invoke-direct {p0}, Lapp/youssef/adhkar/Bridge;->sp()Landroid/content/SharedPreferences;

    move-result-object v1

    const-string v2, "keepAlive"

    invoke-interface {v1, v2, v0}, Landroid/content/SharedPreferences;->getBoolean(Ljava/lang/String;Z)Z

    move-result v0
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    :catch_0
    return v0
.end method

.method public lastPrayed()Ljava/lang/String;
    .locals 3
    .annotation runtime Landroid/webkit/JavascriptInterface;
    .end annotation

    const-string v0, ""

    .line 61
    :try_start_0
    invoke-direct {p0}, Lapp/youssef/adhkar/Bridge;->sp()Landroid/content/SharedPreferences;

    move-result-object v1

    const-string v2, "lastPrayed"

    invoke-interface {v1, v2, v0}, Landroid/content/SharedPreferences;->getString(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    move-result-object v0
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    :catch_0
    return-object v0
.end method

.method public loc()Ljava/lang/String;
    .locals 5
    .annotation runtime Landroid/webkit/JavascriptInterface;
    .end annotation

    .line 653
    new-instance v0, Lorg/json/JSONObject;

    invoke-direct {v0}, Lorg/json/JSONObject;-><init>()V

    :try_start_0
    const-string v1, "lat"

    .line 655
    invoke-direct {p0}, Lapp/youssef/adhkar/Bridge;->sp()Landroid/content/SharedPreferences;

    move-result-object v2

    const-string v3, "loc_lat"

    const v4, 0x41f05aee

    invoke-interface {v2, v3, v4}, Landroid/content/SharedPreferences;->getFloat(Ljava/lang/String;F)F

    move-result v2

    float-to-double v2, v2

    invoke-virtual {v0, v1, v2, v3}, Lorg/json/JSONObject;->put(Ljava/lang/String;D)Lorg/json/JSONObject;

    const-string v1, "lon"

    .line 656
    invoke-direct {p0}, Lapp/youssef/adhkar/Bridge;->sp()Landroid/content/SharedPreferences;

    move-result-object v2

    const-string v3, "loc_lon"

    const v4, 0x41f9e2b7

    invoke-interface {v2, v3, v4}, Landroid/content/SharedPreferences;->getFloat(Ljava/lang/String;F)F

    move-result v2

    float-to-double v2, v2

    invoke-virtual {v0, v1, v2, v3}, Lorg/json/JSONObject;->put(Ljava/lang/String;D)Lorg/json/JSONObject;

    const-string v1, "name"

    .line 657
    invoke-direct {p0}, Lapp/youssef/adhkar/Bridge;->sp()Landroid/content/SharedPreferences;

    move-result-object v2

    const-string v3, "loc_name"

    const-string v4, "\u0627\u0644\u0642\u0627\u0647\u0631\u0629"

    invoke-interface {v2, v3, v4}, Landroid/content/SharedPreferences;->getString(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    move-result-object v2

    invoke-virtual {v0, v1, v2}, Lorg/json/JSONObject;->put(Ljava/lang/String;Ljava/lang/Object;)Lorg/json/JSONObject;

    const-string v1, "tz"

    .line 658
    invoke-direct {p0}, Lapp/youssef/adhkar/Bridge;->sp()Landroid/content/SharedPreferences;

    move-result-object v2

    const-string v3, "loc_tz"

    const-string v4, "Africa/Cairo"

    invoke-interface {v2, v3, v4}, Landroid/content/SharedPreferences;->getString(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    move-result-object v2

    invoke-virtual {v0, v1, v2}, Lorg/json/JSONObject;->put(Ljava/lang/String;Ljava/lang/Object;)Lorg/json/JSONObject;
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 660
    :catch_0
    invoke-virtual {v0}, Lorg/json/JSONObject;->toString()Ljava/lang/String;

    move-result-object v0

    return-object v0
.end method

.method public lockOff()V
    .locals 3
    .annotation runtime Landroid/webkit/JavascriptInterface;
    .end annotation

    .line 389
    :try_start_0
    invoke-direct {p0}, Lapp/youssef/adhkar/Bridge;->sp()Landroid/content/SharedPreferences;

    move-result-object v0

    invoke-interface {v0}, Landroid/content/SharedPreferences;->edit()Landroid/content/SharedPreferences$Editor;

    move-result-object v0

    const-string v1, "lockOn"

    const/4 v2, 0x0

    invoke-interface {v0, v1, v2}, Landroid/content/SharedPreferences$Editor;->putBoolean(Ljava/lang/String;Z)Landroid/content/SharedPreferences$Editor;

    move-result-object v0

    const-string v1, "lockPin"

    invoke-interface {v0, v1}, Landroid/content/SharedPreferences$Editor;->remove(Ljava/lang/String;)Landroid/content/SharedPreferences$Editor;

    move-result-object v0

    invoke-interface {v0}, Landroid/content/SharedPreferences$Editor;->apply()V
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    :catch_0
    return-void
.end method

.method public lockState()Ljava/lang/String;
    .locals 6
    .annotation runtime Landroid/webkit/JavascriptInterface;
    .end annotation

    .line 353
    new-instance v0, Lorg/json/JSONObject;

    invoke-direct {v0}, Lorg/json/JSONObject;-><init>()V

    :try_start_0
    const-string v1, "on"

    .line 355
    invoke-direct {p0}, Lapp/youssef/adhkar/Bridge;->sp()Landroid/content/SharedPreferences;

    move-result-object v2

    const-string v3, "lockOn"

    const/4 v4, 0x0

    invoke-static {v2, v3, v4}, Lapp/youssef/adhkar/Prefs;->bool(Landroid/content/SharedPreferences;Ljava/lang/String;Z)Z

    move-result v2

    invoke-virtual {v0, v1, v2}, Lorg/json/JSONObject;->put(Ljava/lang/String;Z)Lorg/json/JSONObject;

    const-string v1, "pin"

    .line 356
    invoke-direct {p0}, Lapp/youssef/adhkar/Bridge;->sp()Landroid/content/SharedPreferences;

    move-result-object v2

    const-string v3, "lockPin"

    const-string v5, ""

    invoke-interface {v2, v3, v5}, Landroid/content/SharedPreferences;->getString(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    move-result-object v2

    invoke-virtual {v2}, Ljava/lang/String;->length()I

    move-result v2

    if-lez v2, :cond_0

    const/4 v4, 0x1

    :cond_0
    invoke-virtual {v0, v1, v4}, Lorg/json/JSONObject;->put(Ljava/lang/String;Z)Lorg/json/JSONObject;
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 358
    :catch_0
    invoke-virtual {v0}, Lorg/json/JSONObject;->toString()Ljava/lang/String;

    move-result-object v0

    return-object v0
.end method

.method public logOpen()V
    .locals 1
    .annotation runtime Landroid/webkit/JavascriptInterface;
    .end annotation

    .line 429
    :try_start_0
    iget-object v0, p0, Lapp/youssef/adhkar/Bridge;->act:Landroid/app/Activity;

    invoke-static {v0}, Lapp/youssef/adhkar/V11;->onOpen(Landroid/content/Context;)V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    :catchall_0
    return-void
.end method

.method public makeAyahVideo(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)V
    .locals 2
    .annotation runtime Landroid/webkit/JavascriptInterface;
    .end annotation

    .line 960
    :try_start_0
    new-instance v0, Ljava/lang/Thread;

    new-instance v1, Lapp/youssef/adhkar/Bridge$24;

    invoke-direct {v1, p0, p2, p1, p3}, Lapp/youssef/adhkar/Bridge$24;-><init>(Lapp/youssef/adhkar/Bridge;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)V

    invoke-direct {v0, v1}, Ljava/lang/Thread;-><init>(Ljava/lang/Runnable;)V

    .line 1022
    invoke-virtual {v0}, Ljava/lang/Thread;->start()V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    :catchall_0
    return-void
.end method

.method public makeAyahVideoAnim(Ljava/lang/String;Ljava/lang/String;III)V
    .locals 6
    .annotation runtime Landroid/webkit/JavascriptInterface;
    .end annotation

    .line 1215
    :try_start_0
    iget-object v0, p0, Lapp/youssef/adhkar/Bridge;->act:Landroid/app/Activity;

    move-object v1, p1

    move-object v2, p2

    move v3, p3

    move v4, p4

    move v5, p5

    invoke-static/range {v0 .. v5}, Lapp/youssef/adhkar/AyahVideo;->start(Landroid/app/Activity;Ljava/lang/String;Ljava/lang/String;III)V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    :catchall_0
    return-void
.end method

.method public makeAyahVideoMulti(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;III)V
    .locals 10
    .annotation runtime Landroid/webkit/JavascriptInterface;
    .end annotation

    .line 1222
    :try_start_0
    new-instance v0, Ljava/lang/Thread;

    new-instance v9, Lapp/youssef/adhkar/Bridge$25;

    move-object v1, v9

    move-object v2, p0

    move-object v3, p3

    move-object v4, p1

    move-object v5, p2

    move v6, p4

    move v7, p5

    move/from16 v8, p6

    invoke-direct/range {v1 .. v8}, Lapp/youssef/adhkar/Bridge$25;-><init>(Lapp/youssef/adhkar/Bridge;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;III)V

    invoke-direct {v0, v9}, Ljava/lang/Thread;-><init>(Ljava/lang/Runnable;)V

    .line 1304
    invoke-virtual {v0}, Ljava/lang/Thread;->start()V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    :catchall_0
    return-void
.end method

.method public mwRead(Ljava/lang/String;)Ljava/lang/String;
    .locals 8
    .annotation runtime Landroid/webkit/JavascriptInterface;
    .end annotation

    const-string v0, "ERR|badname"

    if-eqz p1, :cond_1

    const/16 v1, 0x2f

    invoke-virtual {p1, v1}, Ljava/lang/String;->indexOf(I)I

    move-result v1

    if-ltz v1, :cond_1

    const-string v1, ".."

    invoke-virtual {p1, v1}, Ljava/lang/String;->indexOf(Ljava/lang/String;)I

    move-result v1

    if-ltz v1, :cond_1

    :try_start_0
    new-instance v2, Ljava/io/File;

    invoke-direct {p0}, Lapp/youssef/adhkar/Bridge;->audioDir()Ljava/io/File;

    move-result-object v3

    invoke-direct {v2, v3, p1}, Ljava/io/File;-><init>(Ljava/io/File;Ljava/lang/String;)V

    const-string v0, "ERR|missing"

    invoke-virtual {v2}, Ljava/io/File;->exists()Z

    move-result v3

    if-eqz v3, :cond_1

    new-instance v3, Ljava/io/FileInputStream;

    const-string v0, "ERR|read"

    invoke-direct {v3, v2}, Ljava/io/FileInputStream;-><init>(Ljava/io/File;)V

    new-instance v4, Ljava/util/zip/GZIPInputStream;

    invoke-direct {v4, v3}, Ljava/util/zip/GZIPInputStream;-><init>(Ljava/io/InputStream;)V

    new-instance v5, Ljava/io/ByteArrayOutputStream;

    invoke-direct {v5}, Ljava/io/ByteArrayOutputStream;-><init>()V

    const/16 v6, 0x2000

    new-array v6, v6, [B

    :goto_0
    invoke-virtual {v4, v6}, Ljava/util/zip/GZIPInputStream;->read([B)I

    move-result v7

    if-lez v7, :cond_0

    const/4 v1, 0x0

    invoke-virtual {v5, v6, v1, v7}, Ljava/io/ByteArrayOutputStream;->write([BII)V

    goto :goto_0

    :cond_0
    invoke-virtual {v4}, Ljava/util/zip/GZIPInputStream;->close()V

    invoke-virtual {v3}, Ljava/io/FileInputStream;->close()V

    new-instance v1, Ljava/lang/String;

    invoke-virtual {v5}, Ljava/io/ByteArrayOutputStream;->toByteArray()[B

    move-result-object v2

    sget-object v3, Ljava/nio/charset/StandardCharsets;->UTF_8:Ljava/nio/charset/Charset;

    invoke-direct {v1, v2, v3}, Ljava/lang/String;-><init>([BLjava/nio/charset/Charset;)V

    move-object v0, v1
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    :catch_0
    :cond_1
    return-object v0
.end method

.method public nextPrayer()Ljava/lang/String;
    .locals 6
    .annotation runtime Landroid/webkit/JavascriptInterface;
    .end annotation

    .line 605
    new-instance v0, Lorg/json/JSONObject;

    invoke-direct {v0}, Lorg/json/JSONObject;-><init>()V

    .line 607
    :try_start_0
    invoke-static {}, Ljava/util/TimeZone;->getDefault()Ljava/util/TimeZone;

    move-result-object v1

    .line 608
    invoke-static {}, Ljava/lang/System;->currentTimeMillis()J

    move-result-wide v2

    .line 609
    invoke-static {v2, v3, v1}, Lapp/youssef/adhkar/PrayerTimes;->nextIndex(JLjava/util/TimeZone;)I

    move-result v4

    const-string v5, "idx"

    .line 610
    invoke-virtual {v0, v5, v4}, Lorg/json/JSONObject;->put(Ljava/lang/String;I)Lorg/json/JSONObject;

    const-string v5, "ts"

    .line 611
    invoke-static {v2, v3, v1}, Lapp/youssef/adhkar/PrayerTimes;->nextTime(JLjava/util/TimeZone;)J

    move-result-wide v1

    invoke-virtual {v0, v5, v1, v2}, Lorg/json/JSONObject;->put(Ljava/lang/String;J)Lorg/json/JSONObject;

    const-string v1, "name"

    .line 612
    sget-object v2, Lapp/youssef/adhkar/PrayerTimes;->NAMES:[Ljava/lang/String;

    aget-object v2, v2, v4

    invoke-virtual {v0, v1, v2}, Lorg/json/JSONObject;->put(Ljava/lang/String;Ljava/lang/Object;)Lorg/json/JSONObject;
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 614
    :catch_0
    invoke-virtual {v0}, Lorg/json/JSONObject;->toString()Ljava/lang/String;

    move-result-object v0

    return-object v0
.end method

.method onPerm(I[Ljava/lang/String;[I)V
    .locals 8

    const/16 p2, 0x1267

    if-eq p1, p2, :cond_0

    return-void

    .line 707
    :cond_0
    array-length p1, p3

    const/4 p2, 0x0

    move v0, p2

    :goto_0
    if-ge p2, p1, :cond_2

    aget v1, p3, p2

    if-nez v1, :cond_1

    const/4 v0, 0x1

    :cond_1
    add-int/lit8 p2, p2, 0x1

    goto :goto_0

    :cond_2
    if-eqz v0, :cond_3

    .line 708
    invoke-direct {p0}, Lapp/youssef/adhkar/Bridge;->fetchLocation()V

    goto :goto_1

    :cond_3
    const-wide/16 v2, 0x0

    const-wide/16 v4, 0x0

    const-string v6, ""

    const-string v7, "perm"

    move-object v1, p0

    invoke-direct/range {v1 .. v7}, Lapp/youssef/adhkar/Bridge;->locCallback(DDLjava/lang/String;Ljava/lang/String;)V

    :goto_1
    return-void
.end method

.method public openAppDetails()V
    .locals 2
    .annotation runtime Landroid/webkit/JavascriptInterface;
    .end annotation

    .line 285
    :try_start_0
    iget-object v0, p0, Lapp/youssef/adhkar/Bridge;->act:Landroid/app/Activity;

    new-instance v1, Lapp/youssef/adhkar/Bridge$10;

    invoke-direct {v1, p0}, Lapp/youssef/adhkar/Bridge$10;-><init>(Lapp/youssef/adhkar/Bridge;)V

    invoke-virtual {v0, v1}, Landroid/app/Activity;->runOnUiThread(Ljava/lang/Runnable;)V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    :catchall_0
    return-void
.end method

.method public openBackupFile()V
    .locals 2
    .annotation runtime Landroid/webkit/JavascriptInterface;
    .end annotation

    .line 895
    iget-object v0, p0, Lapp/youssef/adhkar/Bridge;->act:Landroid/app/Activity;

    new-instance v1, Lapp/youssef/adhkar/Bridge$22;

    invoke-direct {v1, p0}, Lapp/youssef/adhkar/Bridge$22;-><init>(Lapp/youssef/adhkar/Bridge;)V

    invoke-virtual {v0, v1}, Landroid/app/Activity;->runOnUiThread(Ljava/lang/Runnable;)V

    return-void
.end method

.method public openBatterySettings()V
    .locals 2
    .annotation runtime Landroid/webkit/JavascriptInterface;
    .end annotation

    .line 644
    :try_start_0
    iget-object v0, p0, Lapp/youssef/adhkar/Bridge;->act:Landroid/app/Activity;

    new-instance v1, Lapp/youssef/adhkar/Bridge$15;

    invoke-direct {v1, p0}, Lapp/youssef/adhkar/Bridge$15;-><init>(Lapp/youssef/adhkar/Bridge;)V

    invoke-virtual {v0, v1}, Landroid/app/Activity;->runOnUiThread(Ljava/lang/Runnable;)V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    :catchall_0
    return-void
.end method

.method public openDndAccess()V
    .locals 2
    .annotation runtime Landroid/webkit/JavascriptInterface;
    .end annotation

    .line 53
    :try_start_0
    new-instance v0, Landroid/content/Intent;

    const-string v1, "android.settings.NOTIFICATION_POLICY_ACCESS_SETTINGS"

    invoke-direct {v0, v1}, Landroid/content/Intent;-><init>(Ljava/lang/String;)V

    const/high16 v1, 0x10000000

    .line 54
    invoke-virtual {v0, v1}, Landroid/content/Intent;->addFlags(I)Landroid/content/Intent;

    .line 55
    iget-object v1, p0, Lapp/youssef/adhkar/Bridge;->act:Landroid/app/Activity;

    invoke-virtual {v1, v0}, Landroid/app/Activity;->startActivity(Landroid/content/Intent;)V
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    :catch_0
    return-void
.end method

.method public openInstallSettings()V
    .locals 1
    .annotation runtime Landroid/webkit/JavascriptInterface;
    .end annotation

    .line 1783
    :try_start_0
    iget-object v0, p0, Lapp/youssef/adhkar/Bridge;->act:Landroid/app/Activity;

    invoke-static {v0}, Lapp/youssef/adhkar/Updates;->openInstallSettings(Landroid/app/Activity;)V
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    :catch_0
    return-void
.end method

.method public openNotificationSettings()V
    .locals 2
    .annotation runtime Landroid/webkit/JavascriptInterface;
    .end annotation

    .line 636
    :try_start_0
    iget-object v0, p0, Lapp/youssef/adhkar/Bridge;->act:Landroid/app/Activity;

    new-instance v1, Lapp/youssef/adhkar/Bridge$14;

    invoke-direct {v1, p0}, Lapp/youssef/adhkar/Bridge$14;-><init>(Lapp/youssef/adhkar/Bridge;)V

    invoke-virtual {v0, v1}, Landroid/app/Activity;->runOnUiThread(Ljava/lang/Runnable;)V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    :catchall_0
    return-void
.end method

.method public openPostPrayer(I)V
    .locals 2
    .annotation runtime Landroid/webkit/JavascriptInterface;
    .end annotation

    .line 309
    :try_start_0
    iget-object v0, p0, Lapp/youssef/adhkar/Bridge;->act:Landroid/app/Activity;

    instance-of v1, v0, Lapp/youssef/adhkar/AdhanActivity;

    if-eqz v1, :cond_0

    check-cast v0, Lapp/youssef/adhkar/AdhanActivity;

    invoke-virtual {v0, p1}, Lapp/youssef/adhkar/AdhanActivity;->openPostPrayer(I)V
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    :catch_0
    :cond_0
    return-void
.end method

.method public openUrl(Ljava/lang/String;)V
    .locals 2
    .annotation runtime Landroid/webkit/JavascriptInterface;
    .end annotation

    .line 278
    iget-object v0, p0, Lapp/youssef/adhkar/Bridge;->act:Landroid/app/Activity;

    new-instance v1, Lapp/youssef/adhkar/Bridge$9;

    invoke-direct {v1, p0, p1}, Lapp/youssef/adhkar/Bridge$9;-><init>(Lapp/youssef/adhkar/Bridge;Ljava/lang/String;)V

    invoke-virtual {v0, v1}, Landroid/app/Activity;->runOnUiThread(Ljava/lang/Runnable;)V

    return-void
.end method

.method public pasteText()Ljava/lang/String;
    .locals 2
    .annotation runtime Landroid/webkit/JavascriptInterface;
    .end annotation

    .line 830
    :try_start_0
    iget-object v0, p0, Lapp/youssef/adhkar/Bridge;->act:Landroid/app/Activity;

    const-string v1, "clipboard"

    invoke-virtual {v0, v1}, Landroid/app/Activity;->getSystemService(Ljava/lang/String;)Ljava/lang/Object;

    move-result-object v0

    check-cast v0, Landroid/content/ClipboardManager;

    .line 831
    invoke-virtual {v0}, Landroid/content/ClipboardManager;->hasPrimaryClip()Z

    move-result v1

    if-eqz v1, :cond_0

    invoke-virtual {v0}, Landroid/content/ClipboardManager;->getPrimaryClip()Landroid/content/ClipData;

    move-result-object v1

    invoke-virtual {v1}, Landroid/content/ClipData;->getItemCount()I

    move-result v1

    if-lez v1, :cond_0

    .line 832
    invoke-virtual {v0}, Landroid/content/ClipboardManager;->getPrimaryClip()Landroid/content/ClipData;

    move-result-object v0

    const/4 v1, 0x0

    invoke-virtual {v0, v1}, Landroid/content/ClipData;->getItemAt(I)Landroid/content/ClipData$Item;

    move-result-object v0

    iget-object v1, p0, Lapp/youssef/adhkar/Bridge;->act:Landroid/app/Activity;

    invoke-virtual {v0, v1}, Landroid/content/ClipData$Item;->coerceToText(Landroid/content/Context;)Ljava/lang/CharSequence;

    move-result-object v0

    invoke-static {v0}, Ljava/lang/String;->valueOf(Ljava/lang/Object;)Ljava/lang/String;

    move-result-object v0
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    return-object v0

    :catch_0
    :cond_0
    const-string v0, ""

    return-object v0
.end method

.method public permStatus()Ljava/lang/String;
    .locals 5
    .annotation runtime Landroid/webkit/JavascriptInterface;
    .end annotation

    .line 66
    new-instance v0, Lorg/json/JSONObject;

    invoke-direct {v0}, Lorg/json/JSONObject;-><init>()V

    .line 69
    :try_start_0
    sget v1, Landroid/os/Build$VERSION;->SDK_INT:I

    const/16 v2, 0x21

    const/4 v3, 0x0

    const/4 v4, 0x1

    if-lt v1, v2, :cond_2

    .line 70
    iget-object v1, p0, Lapp/youssef/adhkar/Bridge;->act:Landroid/app/Activity;

    const-string v2, "android.permission.POST_NOTIFICATIONS"

    invoke-virtual {v1, v2}, Landroid/app/Activity;->checkSelfPermission(Ljava/lang/String;)I

    move-result v1

    if-nez v1, :cond_1

    :cond_0
    :goto_0
    move v1, v4

    goto :goto_1

    :cond_1
    move v1, v3

    goto :goto_1

    .line 72
    :cond_2
    iget-object v1, p0, Lapp/youssef/adhkar/Bridge;->act:Landroid/app/Activity;

    const-string v2, "notification"

    invoke-virtual {v1, v2}, Landroid/app/Activity;->getSystemService(Ljava/lang/String;)Ljava/lang/Object;

    move-result-object v1

    check-cast v1, Landroid/app/NotificationManager;

    if-eqz v1, :cond_0

    .line 73
    invoke-virtual {v1}, Landroid/app/NotificationManager;->areNotificationsEnabled()Z

    move-result v1

    if-eqz v1, :cond_1

    goto :goto_0

    :goto_1
    const-string v2, "notif"

    .line 75
    invoke-virtual {v0, v2, v1}, Lorg/json/JSONObject;->put(Ljava/lang/String;Z)Lorg/json/JSONObject;

    .line 77
    sget v1, Landroid/os/Build$VERSION;->SDK_INT:I

    const/16 v2, 0x1f

    if-lt v1, v2, :cond_4

    .line 78
    iget-object v1, p0, Lapp/youssef/adhkar/Bridge;->act:Landroid/app/Activity;

    const-string v2, "alarm"

    invoke-virtual {v1, v2}, Landroid/app/Activity;->getSystemService(Ljava/lang/String;)Ljava/lang/Object;

    move-result-object v1

    check-cast v1, Landroid/app/AlarmManager;

    if-eqz v1, :cond_4

    .line 79
    invoke-virtual {v1}, Landroid/app/AlarmManager;->canScheduleExactAlarms()Z

    move-result v1

    if-eqz v1, :cond_3

    goto :goto_2

    :cond_3
    move v1, v3

    goto :goto_3

    :cond_4
    :goto_2
    move v1, v4

    :goto_3
    const-string v2, "exact"

    .line 81
    invoke-virtual {v0, v2, v1}, Lorg/json/JSONObject;->put(Ljava/lang/String;Z)Lorg/json/JSONObject;

    .line 83
    sget v1, Landroid/os/Build$VERSION;->SDK_INT:I

    const/16 v2, 0x22

    if-lt v1, v2, :cond_6

    .line 84
    iget-object v1, p0, Lapp/youssef/adhkar/Bridge;->act:Landroid/app/Activity;

    invoke-virtual {v1}, Landroid/app/Activity;->getPackageManager()Landroid/content/pm/PackageManager;

    move-result-object v1

    invoke-virtual {v1}, Landroid/content/pm/PackageManager;->canRequestPackageInstalls()Z

    .line 85
    iget-object v1, p0, Lapp/youssef/adhkar/Bridge;->act:Landroid/app/Activity;

    invoke-static {v1}, Landroid/provider/Settings;->canDrawOverlays(Landroid/content/Context;)Z
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_2

    .line 88
    :try_start_1
    iget-object v1, p0, Lapp/youssef/adhkar/Bridge;->act:Landroid/app/Activity;

    const-string v2, "android.permission.USE_FULL_SCREEN_INTENT"

    invoke-virtual {v1, v2}, Landroid/app/Activity;->checkSelfPermission(Ljava/lang/String;)I

    move-result v1
    :try_end_1
    .catch Ljava/lang/Exception; {:try_start_1 .. :try_end_1} :catch_0

    if-nez v1, :cond_5

    goto :goto_4

    :cond_5
    move v1, v3

    goto :goto_5

    :catch_0
    :cond_6
    :goto_4
    move v1, v4

    :goto_5
    :try_start_2
    const-string v2, "fullscreen"

    .line 91
    invoke-virtual {v0, v2, v1}, Lorg/json/JSONObject;->put(Ljava/lang/String;Z)Lorg/json/JSONObject;
    :try_end_2
    .catch Ljava/lang/Exception; {:try_start_2 .. :try_end_2} :catch_2

    .line 94
    :try_start_3
    iget-object v1, p0, Lapp/youssef/adhkar/Bridge;->act:Landroid/app/Activity;

    const-string v2, "power"

    invoke-virtual {v1, v2}, Landroid/app/Activity;->getSystemService(Ljava/lang/String;)Ljava/lang/Object;

    move-result-object v1

    check-cast v1, Landroid/os/PowerManager;

    if-eqz v1, :cond_7

    .line 95
    iget-object v2, p0, Lapp/youssef/adhkar/Bridge;->act:Landroid/app/Activity;

    invoke-virtual {v2}, Landroid/app/Activity;->getPackageName()Ljava/lang/String;

    move-result-object v2

    invoke-virtual {v1, v2}, Landroid/os/PowerManager;->isIgnoringBatteryOptimizations(Ljava/lang/String;)Z

    move-result v1
    :try_end_3
    .catch Ljava/lang/Exception; {:try_start_3 .. :try_end_3} :catch_1

    if-eqz v1, :cond_8

    :cond_7
    move v3, v4

    :cond_8
    move v4, v3

    :catch_1
    :try_start_4
    const-string v1, "battery"

    .line 97
    invoke-virtual {v0, v1, v4}, Lorg/json/JSONObject;->put(Ljava/lang/String;Z)Lorg/json/JSONObject;

    const-string v1, "location"

    .line 98
    iget-object v2, p0, Lapp/youssef/adhkar/Bridge;->act:Landroid/app/Activity;

    check-cast v2, Lapp/youssef/adhkar/MainActivity;

    invoke-virtual {v2}, Lapp/youssef/adhkar/MainActivity;->hasLocationPerm()Z

    move-result v2

    invoke-virtual {v0, v1, v2}, Lorg/json/JSONObject;->put(Ljava/lang/String;Z)Lorg/json/JSONObject;

    const-string v1, "overlay"

    .line 99
    iget-object v2, p0, Lapp/youssef/adhkar/Bridge;->act:Landroid/app/Activity;

    invoke-static {v2}, Landroid/provider/Settings;->canDrawOverlays(Landroid/content/Context;)Z

    move-result v2

    invoke-virtual {v0, v1, v2}, Lorg/json/JSONObject;->put(Ljava/lang/String;Z)Lorg/json/JSONObject;

    const-string v1, "sdk"

    .line 100
    sget v2, Landroid/os/Build$VERSION;->SDK_INT:I

    invoke-virtual {v0, v1, v2}, Lorg/json/JSONObject;->put(Ljava/lang/String;I)Lorg/json/JSONObject;
    :try_end_4
    .catch Ljava/lang/Exception; {:try_start_4 .. :try_end_4} :catch_2

    .line 102
    :catch_2
    invoke-virtual {v0}, Lorg/json/JSONObject;->toString()Ljava/lang/String;

    move-result-object v0

    return-object v0
.end method

.method public prayerTimes(I)Ljava/lang/String;
    .locals 11
    .annotation runtime Landroid/webkit/JavascriptInterface;
    .end annotation

    .line 580
    new-instance v0, Lorg/json/JSONObject;

    invoke-direct {v0}, Lorg/json/JSONObject;-><init>()V

    .line 582
    :try_start_0
    iget-object v1, p0, Lapp/youssef/adhkar/Bridge;->act:Landroid/app/Activity;

    invoke-static {v1}, Lapp/youssef/adhkar/PrayerTimes;->zone(Landroid/content/Context;)Ljava/util/TimeZone;

    move-result-object v1

    .line 583
    invoke-static {}, Ljava/lang/System;->currentTimeMillis()J

    move-result-wide v2

    int-to-long v4, p1

    const-wide/32 v6, 0x5265c00

    mul-long/2addr v4, v6

    add-long/2addr v2, v4

    .line 584
    invoke-static {v2, v3, v1}, Lapp/youssef/adhkar/PrayerTimes;->times(JLjava/util/TimeZone;)[J

    move-result-object p1

    const-string v4, "fajr"

    const/4 v5, 0x0

    .line 585
    aget-wide v6, p1, v5

    invoke-virtual {v0, v4, v6, v7}, Lorg/json/JSONObject;->put(Ljava/lang/String;J)Lorg/json/JSONObject;

    const-string v4, "sunrise"

    const/4 v6, 0x1

    .line 586
    aget-wide v7, p1, v6

    invoke-virtual {v0, v4, v7, v8}, Lorg/json/JSONObject;->put(Ljava/lang/String;J)Lorg/json/JSONObject;

    const-string v4, "dhuhr"

    const/4 v7, 0x2

    .line 587
    aget-wide v8, p1, v7

    invoke-virtual {v0, v4, v8, v9}, Lorg/json/JSONObject;->put(Ljava/lang/String;J)Lorg/json/JSONObject;

    const-string v4, "asr"

    const/4 v8, 0x3

    .line 588
    aget-wide v8, p1, v8

    invoke-virtual {v0, v4, v8, v9}, Lorg/json/JSONObject;->put(Ljava/lang/String;J)Lorg/json/JSONObject;

    const-string v4, "maghrib"

    const/4 v8, 0x4

    .line 589
    aget-wide v8, p1, v8

    invoke-virtual {v0, v4, v8, v9}, Lorg/json/JSONObject;->put(Ljava/lang/String;J)Lorg/json/JSONObject;

    const-string v4, "isha"

    const/4 v8, 0x5

    .line 590
    aget-wide v8, p1, v8

    invoke-virtual {v0, v4, v8, v9}, Lorg/json/JSONObject;->put(Ljava/lang/String;J)Lorg/json/JSONObject;

    .line 591
    new-instance p1, Lorg/json/JSONArray;

    invoke-direct {p1}, Lorg/json/JSONArray;-><init>()V

    .line 592
    sget-object v4, Lapp/youssef/adhkar/PrayerTimes;->NAMES:[Ljava/lang/String;

    array-length v8, v4

    move v9, v5

    :goto_0
    if-ge v9, v8, :cond_0

    aget-object v10, v4, v9

    invoke-virtual {p1, v10}, Lorg/json/JSONArray;->put(Ljava/lang/Object;)Lorg/json/JSONArray;

    add-int/lit8 v9, v9, 0x1

    goto :goto_0

    :cond_0
    const-string v4, "names"

    .line 593
    invoke-virtual {v0, v4, p1}, Lorg/json/JSONObject;->put(Ljava/lang/String;Ljava/lang/Object;)Lorg/json/JSONObject;

    .line 594
    invoke-static {v2, v3, v1}, Lapp/youssef/adhkar/PrayerTimes;->extras(JLjava/util/TimeZone;)[J

    move-result-object p1

    const-string v1, "imsak"

    .line 595
    aget-wide v2, p1, v5

    invoke-virtual {v0, v1, v2, v3}, Lorg/json/JSONObject;->put(Ljava/lang/String;J)Lorg/json/JSONObject;

    const-string v1, "midnight"

    .line 596
    aget-wide v2, p1, v6

    invoke-virtual {v0, v1, v2, v3}, Lorg/json/JSONObject;->put(Ljava/lang/String;J)Lorg/json/JSONObject;

    const-string v1, "lastThird"

    .line 597
    aget-wide v2, p1, v7

    invoke-virtual {v0, v1, v2, v3}, Lorg/json/JSONObject;->put(Ljava/lang/String;J)Lorg/json/JSONObject;

    const-string p1, "qibla"

    .line 598
    invoke-static {}, Lapp/youssef/adhkar/PrayerTimes;->qibla()D

    move-result-wide v1

    invoke-static {v1, v2}, Ljava/lang/Math;->round(D)J

    move-result-wide v1

    invoke-virtual {v0, p1, v1, v2}, Lorg/json/JSONObject;->put(Ljava/lang/String;J)Lorg/json/JSONObject;
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 600
    :catch_0
    invoke-virtual {v0}, Lorg/json/JSONObject;->toString()Ljava/lang/String;

    move-result-object p1

    return-object p1
.end method

.method public recPlay()Ljava/lang/String;
    .locals 2
    .annotation runtime Landroid/webkit/JavascriptInterface;
    .end annotation

    .line 514
    :try_start_0
    invoke-direct {p0}, Lapp/youssef/adhkar/Bridge;->recFile()Ljava/io/File;

    move-result-object v0

    invoke-virtual {v0}, Ljava/io/File;->exists()Z

    move-result v0

    if-nez v0, :cond_0

    const-string v0, "none"

    return-object v0

    .line 515
    :cond_0
    iget-object v0, p0, Lapp/youssef/adhkar/Bridge;->recPlayer:Landroid/media/MediaPlayer;
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_1

    if-eqz v0, :cond_1

    :try_start_1
    invoke-virtual {v0}, Landroid/media/MediaPlayer;->release()V
    :try_end_1
    .catch Ljava/lang/Exception; {:try_start_1 .. :try_end_1} :catch_0

    .line 516
    :catch_0
    :cond_1
    :try_start_2
    new-instance v0, Landroid/media/MediaPlayer;

    invoke-direct {v0}, Landroid/media/MediaPlayer;-><init>()V

    iput-object v0, p0, Lapp/youssef/adhkar/Bridge;->recPlayer:Landroid/media/MediaPlayer;

    .line 517
    invoke-direct {p0}, Lapp/youssef/adhkar/Bridge;->recFile()Ljava/io/File;

    move-result-object v1

    invoke-virtual {v1}, Ljava/io/File;->getAbsolutePath()Ljava/lang/String;

    move-result-object v1

    invoke-virtual {v0, v1}, Landroid/media/MediaPlayer;->setDataSource(Ljava/lang/String;)V

    .line 518
    iget-object v0, p0, Lapp/youssef/adhkar/Bridge;->recPlayer:Landroid/media/MediaPlayer;

    invoke-virtual {v0}, Landroid/media/MediaPlayer;->prepare()V

    .line 519
    iget-object v0, p0, Lapp/youssef/adhkar/Bridge;->recPlayer:Landroid/media/MediaPlayer;

    invoke-virtual {v0}, Landroid/media/MediaPlayer;->start()V

    const-string v0, "ok"
    :try_end_2
    .catch Ljava/lang/Exception; {:try_start_2 .. :try_end_2} :catch_1

    return-object v0

    :catch_1
    const-string v0, "err"

    return-object v0
.end method

.method public recStart()Ljava/lang/String;
    .locals 4
    .annotation runtime Landroid/webkit/JavascriptInterface;
    .end annotation

    const-string v0, "android.permission.RECORD_AUDIO"

    .line 487
    :try_start_0
    iget-object v1, p0, Lapp/youssef/adhkar/Bridge;->act:Landroid/app/Activity;

    invoke-virtual {v1, v0}, Landroid/app/Activity;->checkSelfPermission(Ljava/lang/String;)I

    move-result v1

    const/4 v2, 0x1

    if-eqz v1, :cond_0

    .line 488
    iget-object v1, p0, Lapp/youssef/adhkar/Bridge;->act:Landroid/app/Activity;

    new-array v2, v2, [Ljava/lang/String;

    const/4 v3, 0x0

    aput-object v0, v2, v3

    const/16 v0, 0x4f

    invoke-virtual {v1, v2, v0}, Landroid/app/Activity;->requestPermissions([Ljava/lang/String;I)V

    const-string v0, "perm"

    return-object v0

    .line 491
    :cond_0
    invoke-virtual {p0}, Lapp/youssef/adhkar/Bridge;->recStop()Ljava/lang/String;

    .line 492
    new-instance v0, Landroid/media/MediaRecorder;

    invoke-direct {v0}, Landroid/media/MediaRecorder;-><init>()V

    iput-object v0, p0, Lapp/youssef/adhkar/Bridge;->rec:Landroid/media/MediaRecorder;

    .line 493
    invoke-virtual {v0, v2}, Landroid/media/MediaRecorder;->setAudioSource(I)V

    .line 494
    iget-object v0, p0, Lapp/youssef/adhkar/Bridge;->rec:Landroid/media/MediaRecorder;

    const/4 v1, 0x2

    invoke-virtual {v0, v1}, Landroid/media/MediaRecorder;->setOutputFormat(I)V

    .line 495
    iget-object v0, p0, Lapp/youssef/adhkar/Bridge;->rec:Landroid/media/MediaRecorder;

    const/4 v1, 0x3

    invoke-virtual {v0, v1}, Landroid/media/MediaRecorder;->setAudioEncoder(I)V

    .line 496
    iget-object v0, p0, Lapp/youssef/adhkar/Bridge;->rec:Landroid/media/MediaRecorder;

    const v1, 0x17700

    invoke-virtual {v0, v1}, Landroid/media/MediaRecorder;->setAudioEncodingBitRate(I)V

    .line 497
    iget-object v0, p0, Lapp/youssef/adhkar/Bridge;->rec:Landroid/media/MediaRecorder;

    const v1, 0xac44

    invoke-virtual {v0, v1}, Landroid/media/MediaRecorder;->setAudioSamplingRate(I)V

    .line 498
    iget-object v0, p0, Lapp/youssef/adhkar/Bridge;->rec:Landroid/media/MediaRecorder;

    invoke-direct {p0}, Lapp/youssef/adhkar/Bridge;->recFile()Ljava/io/File;

    move-result-object v1

    invoke-virtual {v1}, Ljava/io/File;->getAbsolutePath()Ljava/lang/String;

    move-result-object v1

    invoke-virtual {v0, v1}, Landroid/media/MediaRecorder;->setOutputFile(Ljava/lang/String;)V

    .line 499
    iget-object v0, p0, Lapp/youssef/adhkar/Bridge;->rec:Landroid/media/MediaRecorder;

    invoke-virtual {v0}, Landroid/media/MediaRecorder;->prepare()V

    .line 500
    iget-object v0, p0, Lapp/youssef/adhkar/Bridge;->rec:Landroid/media/MediaRecorder;

    invoke-virtual {v0}, Landroid/media/MediaRecorder;->start()V

    const-string v0, "ok"
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    return-object v0

    .line 502
    :catch_0
    :try_start_1
    iget-object v0, p0, Lapp/youssef/adhkar/Bridge;->rec:Landroid/media/MediaRecorder;

    if-eqz v0, :cond_1

    invoke-virtual {v0}, Landroid/media/MediaRecorder;->release()V
    :try_end_1
    .catch Ljava/lang/Exception; {:try_start_1 .. :try_end_1} :catch_1

    :catch_1
    :cond_1
    const/4 v0, 0x0

    iput-object v0, p0, Lapp/youssef/adhkar/Bridge;->rec:Landroid/media/MediaRecorder;

    const-string v0, "err"

    return-object v0
.end method

.method public recStop()Ljava/lang/String;
    .locals 2
    .annotation runtime Landroid/webkit/JavascriptInterface;
    .end annotation

    const-string v0, "none"

    .line 507
    :try_start_0
    iget-object v1, p0, Lapp/youssef/adhkar/Bridge;->rec:Landroid/media/MediaRecorder;
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_1

    if-eqz v1, :cond_0

    :try_start_1
    invoke-virtual {v1}, Landroid/media/MediaRecorder;->stop()V
    :try_end_1
    .catch Ljava/lang/Exception; {:try_start_1 .. :try_end_1} :catch_0

    :catch_0
    :try_start_2
    iget-object v1, p0, Lapp/youssef/adhkar/Bridge;->rec:Landroid/media/MediaRecorder;

    invoke-virtual {v1}, Landroid/media/MediaRecorder;->release()V

    const/4 v1, 0x0

    iput-object v1, p0, Lapp/youssef/adhkar/Bridge;->rec:Landroid/media/MediaRecorder;

    invoke-direct {p0}, Lapp/youssef/adhkar/Bridge;->recFile()Ljava/io/File;

    move-result-object v1

    invoke-virtual {v1}, Ljava/io/File;->exists()Z

    move-result v1

    if-eqz v1, :cond_0

    const-string v0, "ok"
    :try_end_2
    .catch Ljava/lang/Exception; {:try_start_2 .. :try_end_2} :catch_1

    :catch_1
    :cond_0
    return-object v0
.end method

.method public recStopPlay()V
    .locals 1
    .annotation runtime Landroid/webkit/JavascriptInterface;
    .end annotation

    .line 525
    :try_start_0
    iget-object v0, p0, Lapp/youssef/adhkar/Bridge;->recPlayer:Landroid/media/MediaPlayer;

    if-eqz v0, :cond_0

    invoke-virtual {v0}, Landroid/media/MediaPlayer;->stop()V

    iget-object v0, p0, Lapp/youssef/adhkar/Bridge;->recPlayer:Landroid/media/MediaPlayer;

    invoke-virtual {v0}, Landroid/media/MediaPlayer;->release()V

    const/4 v0, 0x0

    iput-object v0, p0, Lapp/youssef/adhkar/Bridge;->recPlayer:Landroid/media/MediaPlayer;
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    :catch_0
    :cond_0
    return-void
.end method

.method public refreshWidget()V
    .locals 1
    .annotation runtime Landroid/webkit/JavascriptInterface;
    .end annotation

    .line 423
    :try_start_0
    iget-object v0, p0, Lapp/youssef/adhkar/Bridge;->act:Landroid/app/Activity;

    invoke-static {v0}, Lapp/youssef/adhkar/WidgetProvider;->refresh(Landroid/content/Context;)V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    :catchall_0
    return-void
.end method

.method public reschedule()V
    .locals 1
    .annotation runtime Landroid/webkit/JavascriptInterface;
    .end annotation

    .line 619
    :try_start_0
    iget-object v0, p0, Lapp/youssef/adhkar/Bridge;->act:Landroid/app/Activity;

    invoke-static {v0}, Lapp/youssef/adhkar/Scheduler;->scheduleNext(Landroid/content/Context;)V
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    :catch_0
    return-void
.end method

.method public restore(Ljava/lang/String;)Ljava/lang/String;
    .locals 9
    .annotation runtime Landroid/webkit/JavascriptInterface;
    .end annotation

    const-string v0, "bad"

    .line 793
    :try_start_0
    new-instance v1, Lorg/json/JSONObject;

    invoke-direct {v1, p1}, Lorg/json/JSONObject;-><init>(Ljava/lang/String;)V

    const-string p1, "adhkar-youssef"

    const-string v2, "__app"

    .line 794
    invoke-virtual {v1, v2}, Lorg/json/JSONObject;->optString(Ljava/lang/String;)Ljava/lang/String;

    move-result-object v2

    invoke-virtual {p1, v2}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    move-result p1

    if-nez p1, :cond_0

    return-object v0

    .line 795
    :cond_0
    invoke-direct {p0}, Lapp/youssef/adhkar/Bridge;->sp()Landroid/content/SharedPreferences;

    move-result-object p1

    invoke-interface {p1}, Landroid/content/SharedPreferences;->edit()Landroid/content/SharedPreferences$Editor;

    move-result-object p1

    .line 796
    invoke-virtual {v1}, Lorg/json/JSONObject;->keys()Ljava/util/Iterator;

    move-result-object v2

    const/4 v3, 0x0

    .line 798
    :goto_0
    invoke-interface {v2}, Ljava/util/Iterator;->hasNext()Z

    move-result v4

    if-eqz v4, :cond_5

    .line 799
    invoke-interface {v2}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    move-result-object v4

    check-cast v4, Ljava/lang/String;

    const-string v5, "__"

    .line 800
    invoke-virtual {v4, v5}, Ljava/lang/String;->startsWith(Ljava/lang/String;)Z

    move-result v5

    if-eqz v5, :cond_1

    goto :goto_0

    .line 801
    :cond_1
    invoke-virtual {v1, v4}, Lorg/json/JSONObject;->get(Ljava/lang/String;)Ljava/lang/Object;

    move-result-object v5

    .line 802
    instance-of v6, v5, Ljava/lang/Boolean;

    if-eqz v6, :cond_2

    check-cast v5, Ljava/lang/Boolean;

    invoke-virtual {v5}, Ljava/lang/Boolean;->booleanValue()Z

    move-result v5

    invoke-interface {p1, v4, v5}, Landroid/content/SharedPreferences$Editor;->putBoolean(Ljava/lang/String;Z)Landroid/content/SharedPreferences$Editor;

    goto :goto_1

    .line 803
    :cond_2
    instance-of v6, v5, Ljava/lang/Number;

    if-eqz v6, :cond_4

    .line 804
    move-object v6, v5

    check-cast v6, Ljava/lang/Number;

    invoke-virtual {v6}, Ljava/lang/Number;->doubleValue()D

    move-result-wide v6

    const-string v8, "loc_"

    .line 805
    invoke-virtual {v4, v8}, Ljava/lang/String;->startsWith(Ljava/lang/String;)Z

    move-result v8

    if-eqz v8, :cond_3

    double-to-float v5, v6

    invoke-interface {p1, v4, v5}, Landroid/content/SharedPreferences$Editor;->putFloat(Ljava/lang/String;F)Landroid/content/SharedPreferences$Editor;

    goto :goto_1

    .line 806
    :cond_3
    invoke-static {v5}, Ljava/lang/String;->valueOf(Ljava/lang/Object;)Ljava/lang/String;

    move-result-object v5

    invoke-interface {p1, v4, v5}, Landroid/content/SharedPreferences$Editor;->putString(Ljava/lang/String;Ljava/lang/String;)Landroid/content/SharedPreferences$Editor;

    goto :goto_1

    .line 807
    :cond_4
    invoke-static {v5}, Ljava/lang/String;->valueOf(Ljava/lang/Object;)Ljava/lang/String;

    move-result-object v5

    invoke-interface {p1, v4, v5}, Landroid/content/SharedPreferences$Editor;->putString(Ljava/lang/String;Ljava/lang/String;)Landroid/content/SharedPreferences$Editor;

    :goto_1
    add-int/lit8 v3, v3, 0x1

    goto :goto_0

    .line 810
    :cond_5
    invoke-interface {p1}, Landroid/content/SharedPreferences$Editor;->apply()V

    .line 811
    iget-object p1, p0, Lapp/youssef/adhkar/Bridge;->act:Landroid/app/Activity;

    invoke-static {p1}, Lapp/youssef/adhkar/PrayerTimes;->applySaved(Landroid/content/Context;)V

    .line 812
    iget-object p1, p0, Lapp/youssef/adhkar/Bridge;->act:Landroid/app/Activity;

    invoke-static {p1}, Lapp/youssef/adhkar/Scheduler;->scheduleNext(Landroid/content/Context;)V

    .line 813
    new-instance p1, Ljava/lang/StringBuilder;

    invoke-direct {p1}, Ljava/lang/StringBuilder;-><init>()V

    const-string v1, "ok:"

    invoke-virtual {p1, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    invoke-virtual {p1, v3}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    invoke-virtual {p1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    move-result-object p1
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    return-object p1

    :catch_0
    return-object v0
.end method

.method public rotaIndex()I
    .locals 3
    .annotation runtime Landroid/webkit/JavascriptInterface;
    .end annotation

    const/4 v0, 0x0

    .line 339
    :try_start_0
    invoke-direct {p0}, Lapp/youssef/adhkar/Bridge;->sp()Landroid/content/SharedPreferences;

    move-result-object v1

    const-string v2, "rotaIdx"

    invoke-interface {v1, v2, v0}, Landroid/content/SharedPreferences;->getInt(Ljava/lang/String;I)I

    move-result v0
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    :catch_0
    return v0
.end method

.method public save(Ljava/lang/String;Ljava/lang/String;)V
    .locals 1
    .annotation runtime Landroid/webkit/JavascriptInterface;
    .end annotation

    .line 549
    :try_start_0
    invoke-direct {p0}, Lapp/youssef/adhkar/Bridge;->sp()Landroid/content/SharedPreferences;

    move-result-object v0

    invoke-interface {v0}, Landroid/content/SharedPreferences;->edit()Landroid/content/SharedPreferences$Editor;

    move-result-object v0

    invoke-interface {v0, p1, p2}, Landroid/content/SharedPreferences$Editor;->putString(Ljava/lang/String;Ljava/lang/String;)Landroid/content/SharedPreferences$Editor;

    move-result-object p1

    invoke-interface {p1}, Landroid/content/SharedPreferences$Editor;->apply()V
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    :catch_0
    return-void
.end method

.method public saveBackupFile(Ljava/lang/String;)V
    .locals 2
    .annotation runtime Landroid/webkit/JavascriptInterface;
    .end annotation

    .line 888
    iget-object v0, p0, Lapp/youssef/adhkar/Bridge;->act:Landroid/app/Activity;

    new-instance v1, Lapp/youssef/adhkar/Bridge$21;

    invoke-direct {v1, p0, p1}, Lapp/youssef/adhkar/Bridge$21;-><init>(Lapp/youssef/adhkar/Bridge;Ljava/lang/String;)V

    invoke-virtual {v0, v1}, Landroid/app/Activity;->runOnUiThread(Ljava/lang/Runnable;)V

    return-void
.end method

.method public secLog()Ljava/lang/String;
    .locals 3
    .annotation runtime Landroid/webkit/JavascriptInterface;
    .end annotation

    const-string v0, "[]"

    .line 434
    :try_start_0
    invoke-direct {p0}, Lapp/youssef/adhkar/Bridge;->sp()Landroid/content/SharedPreferences;

    move-result-object v1

    const-string v2, "secLog"

    invoke-interface {v1, v2, v0}, Landroid/content/SharedPreferences;->getString(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    move-result-object v0
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    :catchall_0
    return-object v0
.end method

.method public setAdhanSound(Z)V
    .locals 2
    .annotation runtime Landroid/webkit/JavascriptInterface;
    .end annotation

    .line 314
    :try_start_0
    invoke-direct {p0}, Lapp/youssef/adhkar/Bridge;->sp()Landroid/content/SharedPreferences;

    move-result-object v0

    invoke-interface {v0}, Landroid/content/SharedPreferences;->edit()Landroid/content/SharedPreferences$Editor;

    move-result-object v0

    const-string v1, "adhanSound"

    invoke-interface {v0, v1, p1}, Landroid/content/SharedPreferences$Editor;->putBoolean(Ljava/lang/String;Z)Landroid/content/SharedPreferences$Editor;

    move-result-object p1

    invoke-interface {p1}, Landroid/content/SharedPreferences$Editor;->apply()V
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    :catch_0
    return-void
.end method

.method public setAyahPool(Ljava/lang/String;)V
    .locals 2
    .annotation runtime Landroid/webkit/JavascriptInterface;
    .end annotation

    .line 217
    :try_start_0
    invoke-direct {p0}, Lapp/youssef/adhkar/Bridge;->sp()Landroid/content/SharedPreferences;

    move-result-object v0

    invoke-interface {v0}, Landroid/content/SharedPreferences;->edit()Landroid/content/SharedPreferences$Editor;

    move-result-object v0

    const-string v1, "ayahPool"

    if-nez p1, :cond_0

    const-string p1, ""

    :cond_0
    invoke-interface {v0, v1, p1}, Landroid/content/SharedPreferences$Editor;->putString(Ljava/lang/String;Ljava/lang/String;)Landroid/content/SharedPreferences$Editor;

    move-result-object p1

    invoke-interface {p1}, Landroid/content/SharedPreferences$Editor;->apply()V
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    :catch_0
    return-void
.end method

.method public setBool(Ljava/lang/String;Z)V
    .locals 1
    .annotation runtime Landroid/webkit/JavascriptInterface;
    .end annotation

    .line 540
    :try_start_0
    invoke-direct {p0}, Lapp/youssef/adhkar/Bridge;->sp()Landroid/content/SharedPreferences;

    move-result-object v0

    invoke-interface {v0}, Landroid/content/SharedPreferences;->edit()Landroid/content/SharedPreferences$Editor;

    move-result-object v0

    invoke-interface {v0, p1, p2}, Landroid/content/SharedPreferences$Editor;->putBoolean(Ljava/lang/String;Z)Landroid/content/SharedPreferences$Editor;

    move-result-object p1

    invoke-interface {p1}, Landroid/content/SharedPreferences$Editor;->apply()V
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    :catch_0
    return-void
.end method

.method public setFastPlan(Ljava/lang/String;)V
    .locals 2
    .annotation runtime Landroid/webkit/JavascriptInterface;
    .end annotation

    .line 447
    :try_start_0
    invoke-direct {p0}, Lapp/youssef/adhkar/Bridge;->sp()Landroid/content/SharedPreferences;

    move-result-object v0

    invoke-interface {v0}, Landroid/content/SharedPreferences;->edit()Landroid/content/SharedPreferences$Editor;

    move-result-object v0

    const-string v1, "fastPlan"

    if-nez p1, :cond_0

    const-string p1, "[]"

    :cond_0
    invoke-interface {v0, v1, p1}, Landroid/content/SharedPreferences$Editor;->putString(Ljava/lang/String;Ljava/lang/String;)Landroid/content/SharedPreferences$Editor;

    move-result-object p1

    invoke-interface {p1}, Landroid/content/SharedPreferences$Editor;->apply()V

    iget-object p1, p0, Lapp/youssef/adhkar/Bridge;->act:Landroid/app/Activity;

    invoke-static {p1}, Lapp/youssef/adhkar/V11;->scheduleFast(Landroid/content/Context;)V
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    :catch_0
    return-void
.end method

.method public setFocus(ZI)V
    .locals 2
    .annotation runtime Landroid/webkit/JavascriptInterface;
    .end annotation

    .line 461
    invoke-direct {p0}, Lapp/youssef/adhkar/Bridge;->sp()Landroid/content/SharedPreferences;

    move-result-object v0

    invoke-interface {v0}, Landroid/content/SharedPreferences;->edit()Landroid/content/SharedPreferences$Editor;

    move-result-object v0

    const-string v1, "focusOn"

    invoke-interface {v0, v1, p1}, Landroid/content/SharedPreferences$Editor;->putBoolean(Ljava/lang/String;Z)Landroid/content/SharedPreferences$Editor;

    move-result-object p1

    const-string v0, "focusMin"

    invoke-interface {p1, v0, p2}, Landroid/content/SharedPreferences$Editor;->putInt(Ljava/lang/String;I)Landroid/content/SharedPreferences$Editor;

    move-result-object p1

    invoke-interface {p1}, Landroid/content/SharedPreferences$Editor;->apply()V

    return-void
.end method

.method public setHadithWidget(Ljava/lang/String;Ljava/lang/String;)V
    .locals 2
    .annotation runtime Landroid/webkit/JavascriptInterface;
    .end annotation

    .line 474
    :try_start_0
    invoke-direct {p0}, Lapp/youssef/adhkar/Bridge;->sp()Landroid/content/SharedPreferences;

    move-result-object v0

    invoke-interface {v0}, Landroid/content/SharedPreferences;->edit()Landroid/content/SharedPreferences$Editor;

    move-result-object v0

    const-string v1, "wHadith"

    invoke-interface {v0, v1, p1}, Landroid/content/SharedPreferences$Editor;->putString(Ljava/lang/String;Ljava/lang/String;)Landroid/content/SharedPreferences$Editor;

    move-result-object p1

    const-string v0, "wHadithRef"

    invoke-interface {p1, v0, p2}, Landroid/content/SharedPreferences$Editor;->putString(Ljava/lang/String;Ljava/lang/String;)Landroid/content/SharedPreferences$Editor;

    move-result-object p1

    invoke-interface {p1}, Landroid/content/SharedPreferences$Editor;->apply()V

    .line 475
    iget-object p1, p0, Lapp/youssef/adhkar/Bridge;->act:Landroid/app/Activity;

    invoke-static {p1}, Lapp/youssef/adhkar/WidgetHadith;->refresh(Landroid/content/Context;)V
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    :catch_0
    return-void
.end method

.method public setKeepAlive(Z)V
    .locals 2
    .annotation runtime Landroid/webkit/JavascriptInterface;
    .end annotation

    .line 320
    :try_start_0
    invoke-direct {p0}, Lapp/youssef/adhkar/Bridge;->sp()Landroid/content/SharedPreferences;

    move-result-object v0

    invoke-interface {v0}, Landroid/content/SharedPreferences;->edit()Landroid/content/SharedPreferences$Editor;

    move-result-object v0

    const-string v1, "keepAlive"

    invoke-interface {v0, v1, p1}, Landroid/content/SharedPreferences$Editor;->putBoolean(Ljava/lang/String;Z)Landroid/content/SharedPreferences$Editor;

    move-result-object v0

    invoke-interface {v0}, Landroid/content/SharedPreferences$Editor;->apply()V

    if-eqz p1, :cond_0

    .line 321
    iget-object p1, p0, Lapp/youssef/adhkar/Bridge;->act:Landroid/app/Activity;

    invoke-static {p1}, Lapp/youssef/adhkar/KeepAliveService;->start(Landroid/content/Context;)V

    goto :goto_0

    :cond_0
    iget-object p1, p0, Lapp/youssef/adhkar/Bridge;->act:Landroid/app/Activity;

    invoke-static {p1}, Lapp/youssef/adhkar/KeepAliveService;->stop(Landroid/content/Context;)V
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    :catch_0
    :goto_0
    return-void
.end method

.method public setLoc(DDLjava/lang/String;Ljava/lang/String;)V
    .locals 3
    .annotation runtime Landroid/webkit/JavascriptInterface;
    .end annotation

    .line 666
    :try_start_0
    invoke-direct {p0}, Lapp/youssef/adhkar/Bridge;->sp()Landroid/content/SharedPreferences;

    move-result-object v0

    invoke-interface {v0}, Landroid/content/SharedPreferences;->edit()Landroid/content/SharedPreferences$Editor;

    move-result-object v0

    const-string v1, "loc_lat"

    double-to-float v2, p1

    invoke-interface {v0, v1, v2}, Landroid/content/SharedPreferences$Editor;->putFloat(Ljava/lang/String;F)Landroid/content/SharedPreferences$Editor;

    move-result-object v0

    const-string v1, "loc_lon"

    double-to-float v2, p3

    invoke-interface {v0, v1, v2}, Landroid/content/SharedPreferences$Editor;->putFloat(Ljava/lang/String;F)Landroid/content/SharedPreferences$Editor;

    move-result-object v0

    const-string v1, "loc_name"
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    const-string v2, ""

    if-nez p5, :cond_0

    move-object p5, v2

    .line 667
    :cond_0
    :try_start_1
    invoke-interface {v0, v1, p5}, Landroid/content/SharedPreferences$Editor;->putString(Ljava/lang/String;Ljava/lang/String;)Landroid/content/SharedPreferences$Editor;

    move-result-object p5

    const-string v0, "loc_tz"

    if-nez p6, :cond_1

    move-object p6, v2

    .line 668
    :cond_1
    invoke-interface {p5, v0, p6}, Landroid/content/SharedPreferences$Editor;->putString(Ljava/lang/String;Ljava/lang/String;)Landroid/content/SharedPreferences$Editor;

    move-result-object p5

    invoke-interface {p5}, Landroid/content/SharedPreferences$Editor;->apply()V

    .line 669
    invoke-static {p1, p2, p3, p4}, Lapp/youssef/adhkar/PrayerTimes;->setLocation(DD)V

    .line 670
    iget-object p1, p0, Lapp/youssef/adhkar/Bridge;->act:Landroid/app/Activity;

    invoke-static {p1}, Lapp/youssef/adhkar/Scheduler;->scheduleNext(Landroid/content/Context;)V
    :try_end_1
    .catch Ljava/lang/Exception; {:try_start_1 .. :try_end_1} :catch_0

    :catch_0
    return-void
.end method

.method public setPin(Ljava/lang/String;)V
    .locals 9
    .annotation runtime Landroid/webkit/JavascriptInterface;
    .end annotation

    const-string v0, "lockOn"

    const-string v1, "lockPin"

    const/4 v2, 0x0

    if-eqz p1, :cond_2

    .line 364
    :try_start_0
    invoke-virtual {p1}, Ljava/lang/String;->length()I

    move-result v3

    const/4 v4, 0x4

    if-ge v3, v4, :cond_0

    goto :goto_1

    :cond_0
    const-string v3, "SHA-256"

    .line 365
    invoke-static {v3}, Ljava/security/MessageDigest;->getInstance(Ljava/lang/String;)Ljava/security/MessageDigest;

    move-result-object v3

    const-string v4, "UTF-8"

    .line 366
    invoke-virtual {p1, v4}, Ljava/lang/String;->getBytes(Ljava/lang/String;)[B

    move-result-object p1

    invoke-virtual {v3, p1}, Ljava/security/MessageDigest;->digest([B)[B

    move-result-object p1

    .line 367
    new-instance v3, Ljava/lang/StringBuilder;

    invoke-direct {v3}, Ljava/lang/StringBuilder;-><init>()V

    .line 368
    array-length v4, p1

    move v5, v2

    :goto_0
    const/4 v6, 0x1

    if-ge v5, v4, :cond_1

    aget-byte v7, p1, v5

    const-string v8, "%02x"

    new-array v6, v6, [Ljava/lang/Object;

    invoke-static {v7}, Ljava/lang/Byte;->valueOf(B)Ljava/lang/Byte;

    move-result-object v7

    aput-object v7, v6, v2

    invoke-static {v8, v6}, Ljava/lang/String;->format(Ljava/lang/String;[Ljava/lang/Object;)Ljava/lang/String;

    move-result-object v6

    invoke-virtual {v3, v6}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    add-int/lit8 v5, v5, 0x1

    goto :goto_0

    .line 369
    :cond_1
    invoke-direct {p0}, Lapp/youssef/adhkar/Bridge;->sp()Landroid/content/SharedPreferences;

    move-result-object p1

    invoke-interface {p1}, Landroid/content/SharedPreferences;->edit()Landroid/content/SharedPreferences$Editor;

    move-result-object p1

    invoke-virtual {v3}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    move-result-object v2

    invoke-interface {p1, v1, v2}, Landroid/content/SharedPreferences$Editor;->putString(Ljava/lang/String;Ljava/lang/String;)Landroid/content/SharedPreferences$Editor;

    move-result-object p1

    invoke-interface {p1, v0, v6}, Landroid/content/SharedPreferences$Editor;->putBoolean(Ljava/lang/String;Z)Landroid/content/SharedPreferences$Editor;

    move-result-object p1

    invoke-interface {p1}, Landroid/content/SharedPreferences$Editor;->apply()V

    goto :goto_2

    .line 364
    :cond_2
    :goto_1
    invoke-direct {p0}, Lapp/youssef/adhkar/Bridge;->sp()Landroid/content/SharedPreferences;

    move-result-object p1

    invoke-interface {p1}, Landroid/content/SharedPreferences;->edit()Landroid/content/SharedPreferences$Editor;

    move-result-object p1

    invoke-interface {p1, v1}, Landroid/content/SharedPreferences$Editor;->remove(Ljava/lang/String;)Landroid/content/SharedPreferences$Editor;

    move-result-object p1

    invoke-interface {p1, v0, v2}, Landroid/content/SharedPreferences$Editor;->putBoolean(Ljava/lang/String;Z)Landroid/content/SharedPreferences$Editor;

    move-result-object p1

    invoke-interface {p1}, Landroid/content/SharedPreferences$Editor;->apply()V
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    :catch_0
    :goto_2
    return-void
.end method

.method public setPref(Ljava/lang/String;Z)V
    .locals 1
    .annotation runtime Landroid/webkit/JavascriptInterface;
    .end annotation

    .line 573
    :try_start_0
    invoke-direct {p0}, Lapp/youssef/adhkar/Bridge;->sp()Landroid/content/SharedPreferences;

    move-result-object v0

    invoke-interface {v0}, Landroid/content/SharedPreferences;->edit()Landroid/content/SharedPreferences$Editor;

    move-result-object v0

    invoke-interface {v0, p1, p2}, Landroid/content/SharedPreferences$Editor;->putBoolean(Ljava/lang/String;Z)Landroid/content/SharedPreferences$Editor;

    move-result-object p1

    invoke-interface {p1}, Landroid/content/SharedPreferences$Editor;->apply()V

    .line 574
    iget-object p1, p0, Lapp/youssef/adhkar/Bridge;->act:Landroid/app/Activity;

    invoke-static {p1}, Lapp/youssef/adhkar/Scheduler;->scheduleNext(Landroid/content/Context;)V
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    :catch_0
    return-void
.end method

.method public setQuiet(ZII)V
    .locals 2
    .annotation runtime Landroid/webkit/JavascriptInterface;
    .end annotation

    .line 348
    :try_start_0
    invoke-direct {p0}, Lapp/youssef/adhkar/Bridge;->sp()Landroid/content/SharedPreferences;

    move-result-object v0

    invoke-interface {v0}, Landroid/content/SharedPreferences;->edit()Landroid/content/SharedPreferences$Editor;

    move-result-object v0

    const-string v1, "quietOn"

    invoke-interface {v0, v1, p1}, Landroid/content/SharedPreferences$Editor;->putBoolean(Ljava/lang/String;Z)Landroid/content/SharedPreferences$Editor;

    move-result-object p1

    const-string v0, "quietFrom"

    invoke-interface {p1, v0, p2}, Landroid/content/SharedPreferences$Editor;->putInt(Ljava/lang/String;I)Landroid/content/SharedPreferences$Editor;

    move-result-object p1

    const-string p2, "quietTo"

    invoke-interface {p1, p2, p3}, Landroid/content/SharedPreferences$Editor;->putInt(Ljava/lang/String;I)Landroid/content/SharedPreferences$Editor;

    move-result-object p1

    invoke-interface {p1}, Landroid/content/SharedPreferences$Editor;->apply()V

    iget-object p1, p0, Lapp/youssef/adhkar/Bridge;->act:Landroid/app/Activity;

    invoke-static {p1}, Lapp/youssef/adhkar/Scheduler;->scheduleNext(Landroid/content/Context;)V
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    :catch_0
    return-void
.end method

.method public setRotaEvery(I)V
    .locals 2
    .annotation runtime Landroid/webkit/JavascriptInterface;
    .end annotation

    .line 343
    :try_start_0
    invoke-direct {p0}, Lapp/youssef/adhkar/Bridge;->sp()Landroid/content/SharedPreferences;

    move-result-object v0

    invoke-interface {v0}, Landroid/content/SharedPreferences;->edit()Landroid/content/SharedPreferences$Editor;

    move-result-object v0

    const-string v1, "rotaEvery"

    invoke-interface {v0, v1, p1}, Landroid/content/SharedPreferences$Editor;->putInt(Ljava/lang/String;I)Landroid/content/SharedPreferences$Editor;

    move-result-object p1

    invoke-interface {p1}, Landroid/content/SharedPreferences$Editor;->apply()V

    iget-object p1, p0, Lapp/youssef/adhkar/Bridge;->act:Landroid/app/Activity;

    invoke-static {p1}, Lapp/youssef/adhkar/Scheduler;->scheduleRota(Landroid/content/Context;)V
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    :catch_0
    return-void
.end method

.method public setRotaPool(Ljava/lang/String;)V
    .locals 2
    .annotation runtime Landroid/webkit/JavascriptInterface;
    .end annotation

    .line 335
    :try_start_0
    invoke-direct {p0}, Lapp/youssef/adhkar/Bridge;->sp()Landroid/content/SharedPreferences;

    move-result-object v0

    invoke-interface {v0}, Landroid/content/SharedPreferences;->edit()Landroid/content/SharedPreferences$Editor;

    move-result-object v0

    const-string v1, "rotaPool"

    if-nez p1, :cond_0

    const-string p1, ""

    :cond_0
    invoke-interface {v0, v1, p1}, Landroid/content/SharedPreferences$Editor;->putString(Ljava/lang/String;Ljava/lang/String;)Landroid/content/SharedPreferences$Editor;

    move-result-object p1

    invoke-interface {p1}, Landroid/content/SharedPreferences$Editor;->apply()V
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    :catch_0
    return-void
.end method

.method public setSecOpts(ZZ)V
    .locals 2
    .annotation runtime Landroid/webkit/JavascriptInterface;
    .end annotation

    .line 443
    invoke-direct {p0}, Lapp/youssef/adhkar/Bridge;->sp()Landroid/content/SharedPreferences;

    move-result-object v0

    invoke-interface {v0}, Landroid/content/SharedPreferences;->edit()Landroid/content/SharedPreferences$Editor;

    move-result-object v0

    const-string v1, "notifyOpen"

    invoke-interface {v0, v1, p1}, Landroid/content/SharedPreferences$Editor;->putBoolean(Ljava/lang/String;Z)Landroid/content/SharedPreferences$Editor;

    move-result-object p1

    const-string v0, "intruderOn"

    invoke-interface {p1, v0, p2}, Landroid/content/SharedPreferences$Editor;->putBoolean(Ljava/lang/String;Z)Landroid/content/SharedPreferences$Editor;

    move-result-object p1

    invoke-interface {p1}, Landroid/content/SharedPreferences$Editor;->apply()V

    return-void
.end method

.method public setWidgetData(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)V
    .locals 2
    .annotation runtime Landroid/webkit/JavascriptInterface;
    .end annotation

    .line 466
    :try_start_0
    invoke-direct {p0}, Lapp/youssef/adhkar/Bridge;->sp()Landroid/content/SharedPreferences;

    move-result-object v0

    invoke-interface {v0}, Landroid/content/SharedPreferences;->edit()Landroid/content/SharedPreferences$Editor;

    move-result-object v0

    const-string v1, "wAyah"

    invoke-interface {v0, v1, p1}, Landroid/content/SharedPreferences$Editor;->putString(Ljava/lang/String;Ljava/lang/String;)Landroid/content/SharedPreferences$Editor;

    move-result-object p1

    const-string v0, "wRef"

    invoke-interface {p1, v0, p2}, Landroid/content/SharedPreferences$Editor;->putString(Ljava/lang/String;Ljava/lang/String;)Landroid/content/SharedPreferences$Editor;

    move-result-object p1

    const-string p2, "wWird"

    invoke-interface {p1, p2, p3}, Landroid/content/SharedPreferences$Editor;->putString(Ljava/lang/String;Ljava/lang/String;)Landroid/content/SharedPreferences$Editor;

    move-result-object p1

    invoke-interface {p1}, Landroid/content/SharedPreferences$Editor;->apply()V

    .line 467
    iget-object p1, p0, Lapp/youssef/adhkar/Bridge;->act:Landroid/app/Activity;

    invoke-static {p1}, Lapp/youssef/adhkar/WidgetProvider;->refresh(Landroid/content/Context;)V

    iget-object p1, p0, Lapp/youssef/adhkar/Bridge;->act:Landroid/app/Activity;

    invoke-static {p1}, Lapp/youssef/adhkar/WidgetLarge;->refresh(Landroid/content/Context;)V
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    :catch_0
    return-void
.end method

.method public settings()Ljava/lang/String;
    .locals 13
    .annotation runtime Landroid/webkit/JavascriptInterface;
    .end annotation

    const-string v0, "wird"

    const-string v1, "adhkar"

    const-string v2, "ask"

    const-string v3, "keepAlive"

    const-string v4, "adhanSound"

    const-string v5, "ongoing"

    const-string v6, "content"

    const-string v7, "hourly"

    const-string v8, "pre"

    const-string v9, "prayer"

    .line 554
    new-instance v10, Lorg/json/JSONObject;

    invoke-direct {v10}, Lorg/json/JSONObject;-><init>()V

    .line 556
    :try_start_0
    invoke-direct {p0}, Lapp/youssef/adhkar/Bridge;->sp()Landroid/content/SharedPreferences;

    move-result-object v11

    const/4 v12, 0x1

    invoke-interface {v11, v9, v12}, Landroid/content/SharedPreferences;->getBoolean(Ljava/lang/String;Z)Z

    move-result v11

    invoke-virtual {v10, v9, v11}, Lorg/json/JSONObject;->put(Ljava/lang/String;Z)Lorg/json/JSONObject;

    .line 557
    invoke-direct {p0}, Lapp/youssef/adhkar/Bridge;->sp()Landroid/content/SharedPreferences;

    move-result-object v9

    invoke-interface {v9, v8, v12}, Landroid/content/SharedPreferences;->getBoolean(Ljava/lang/String;Z)Z

    move-result v9

    invoke-virtual {v10, v8, v9}, Lorg/json/JSONObject;->put(Ljava/lang/String;Z)Lorg/json/JSONObject;

    .line 558
    invoke-direct {p0}, Lapp/youssef/adhkar/Bridge;->sp()Landroid/content/SharedPreferences;

    move-result-object v8

    invoke-interface {v8, v7, v12}, Landroid/content/SharedPreferences;->getBoolean(Ljava/lang/String;Z)Z

    move-result v8

    invoke-virtual {v10, v7, v8}, Lorg/json/JSONObject;->put(Ljava/lang/String;Z)Lorg/json/JSONObject;

    .line 559
    invoke-direct {p0}, Lapp/youssef/adhkar/Bridge;->sp()Landroid/content/SharedPreferences;

    move-result-object v7

    invoke-interface {v7, v6, v12}, Landroid/content/SharedPreferences;->getBoolean(Ljava/lang/String;Z)Z

    move-result v7

    invoke-virtual {v10, v6, v7}, Lorg/json/JSONObject;->put(Ljava/lang/String;Z)Lorg/json/JSONObject;

    .line 560
    invoke-direct {p0}, Lapp/youssef/adhkar/Bridge;->sp()Landroid/content/SharedPreferences;

    move-result-object v6

    const/4 v7, 0x0

    invoke-interface {v6, v5, v7}, Landroid/content/SharedPreferences;->getBoolean(Ljava/lang/String;Z)Z

    move-result v6

    invoke-virtual {v10, v5, v6}, Lorg/json/JSONObject;->put(Ljava/lang/String;Z)Lorg/json/JSONObject;

    .line 561
    invoke-direct {p0}, Lapp/youssef/adhkar/Bridge;->sp()Landroid/content/SharedPreferences;

    move-result-object v5

    invoke-interface {v5, v4, v12}, Landroid/content/SharedPreferences;->getBoolean(Ljava/lang/String;Z)Z

    move-result v5

    invoke-virtual {v10, v4, v5}, Lorg/json/JSONObject;->put(Ljava/lang/String;Z)Lorg/json/JSONObject;

    .line 562
    invoke-direct {p0}, Lapp/youssef/adhkar/Bridge;->sp()Landroid/content/SharedPreferences;

    move-result-object v4

    invoke-interface {v4, v3, v12}, Landroid/content/SharedPreferences;->getBoolean(Ljava/lang/String;Z)Z

    move-result v4

    invoke-virtual {v10, v3, v4}, Lorg/json/JSONObject;->put(Ljava/lang/String;Z)Lorg/json/JSONObject;

    .line 563
    invoke-direct {p0}, Lapp/youssef/adhkar/Bridge;->sp()Landroid/content/SharedPreferences;

    move-result-object v3

    invoke-interface {v3, v2, v12}, Landroid/content/SharedPreferences;->getBoolean(Ljava/lang/String;Z)Z

    move-result v3

    invoke-virtual {v10, v2, v3}, Lorg/json/JSONObject;->put(Ljava/lang/String;Z)Lorg/json/JSONObject;

    .line 564
    invoke-direct {p0}, Lapp/youssef/adhkar/Bridge;->sp()Landroid/content/SharedPreferences;

    move-result-object v2

    invoke-interface {v2, v1, v12}, Landroid/content/SharedPreferences;->getBoolean(Ljava/lang/String;Z)Z

    move-result v2

    invoke-virtual {v10, v1, v2}, Lorg/json/JSONObject;->put(Ljava/lang/String;Z)Lorg/json/JSONObject;

    .line 565
    invoke-direct {p0}, Lapp/youssef/adhkar/Bridge;->sp()Landroid/content/SharedPreferences;

    move-result-object v1

    invoke-interface {v1, v0, v12}, Landroid/content/SharedPreferences;->getBoolean(Ljava/lang/String;Z)Z

    move-result v1

    invoke-virtual {v10, v0, v1}, Lorg/json/JSONObject;->put(Ljava/lang/String;Z)Lorg/json/JSONObject;
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 567
    :catch_0
    invoke-virtual {v10}, Lorg/json/JSONObject;->toString()Ljava/lang/String;

    move-result-object v0

    return-object v0
.end method

.method public shareAudioUrl(Ljava/lang/String;Ljava/lang/String;)V
    .locals 2
    .annotation runtime Landroid/webkit/JavascriptInterface;
    .end annotation

    if-nez p2, :cond_0

    :try_start_0
    const-string p2, "ayah.mp3"

    .line 1680
    :cond_0
    invoke-static {p2}, Lapp/youssef/adhkar/Bridge;->safeId(Ljava/lang/String;)Ljava/lang/String;

    move-result-object p2

    const/16 v0, 0x2e

    .line 1681
    invoke-virtual {p2, v0}, Ljava/lang/String;->indexOf(I)I

    .line 1682
    new-instance v0, Ljava/lang/Thread;

    new-instance v1, Lapp/youssef/adhkar/Bridge$29;

    invoke-direct {v1, p0, p2, p1}, Lapp/youssef/adhkar/Bridge$29;-><init>(Lapp/youssef/adhkar/Bridge;Ljava/lang/String;Ljava/lang/String;)V

    invoke-direct {v0, v1}, Ljava/lang/Thread;-><init>(Ljava/lang/Runnable;)V

    .line 1720
    invoke-virtual {v0}, Ljava/lang/Thread;->start()V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    :catchall_0
    return-void
.end method

.method public shareFileBase64(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)V
    .locals 7
    .annotation runtime Landroid/webkit/JavascriptInterface;
    .end annotation

    const-string v0, "png"

    const-string v1, "webm"

    const-string v2, "mp4"

    const-string v3, "share"

    const-string v4, "content://app.youssef.adhkar.img/"

    if-nez p2, :cond_0

    :try_start_0
    const-string p2, ""

    :cond_0
    const/16 v5, 0x2c

    .line 1642
    invoke-virtual {p2, v5}, Ljava/lang/String;->indexOf(I)I

    move-result v5

    if-ltz v5, :cond_1

    add-int/lit8 v5, v5, 0x1

    .line 1643
    invoke-virtual {p2, v5}, Ljava/lang/String;->substring(I)Ljava/lang/String;

    move-result-object p2

    :cond_1
    const/4 v5, 0x0

    .line 1644
    invoke-static {p2, v5}, Landroid/util/Base64;->decode(Ljava/lang/String;I)[B

    move-result-object p2

    .line 1645
    new-instance v5, Ljava/io/File;

    iget-object v6, p0, Lapp/youssef/adhkar/Bridge;->act:Landroid/app/Activity;

    invoke-virtual {v6}, Landroid/app/Activity;->getCacheDir()Ljava/io/File;

    move-result-object v6

    invoke-direct {v5, v6, v3}, Ljava/io/File;-><init>(Ljava/io/File;Ljava/lang/String;)V

    .line 1646
    invoke-virtual {v5}, Ljava/io/File;->exists()Z

    move-result v6

    if-nez v6, :cond_2

    invoke-virtual {v5}, Ljava/io/File;->mkdirs()Z

    :cond_2
    if-nez p1, :cond_3

    move-object p1, v3

    .line 1647
    :cond_3
    invoke-static {p1}, Lapp/youssef/adhkar/Bridge;->safeId(Ljava/lang/String;)Ljava/lang/String;

    move-result-object p1

    const/16 v3, 0x2e

    .line 1648
    invoke-virtual {p1, v3}, Ljava/lang/String;->indexOf(I)I

    move-result v3

    if-gez v3, :cond_8

    const-string v3, "bin"

    if-eqz p3, :cond_4

    .line 1650
    invoke-virtual {p3, v2}, Ljava/lang/String;->indexOf(Ljava/lang/String;)I

    move-result v6

    if-ltz v6, :cond_4

    move-object v0, v2

    goto :goto_0

    :cond_4
    if-eqz p3, :cond_5

    .line 1651
    invoke-virtual {p3, v1}, Ljava/lang/String;->indexOf(Ljava/lang/String;)I

    move-result v2

    if-ltz v2, :cond_5

    move-object v0, v1

    goto :goto_0

    :cond_5
    if-eqz p3, :cond_6

    .line 1652
    invoke-virtual {p3, v0}, Ljava/lang/String;->indexOf(Ljava/lang/String;)I

    move-result v1

    if-ltz v1, :cond_6

    goto :goto_0

    :cond_6
    if-eqz p3, :cond_7

    const-string v0, "image"

    .line 1653
    invoke-virtual {p3, v0}, Ljava/lang/String;->indexOf(Ljava/lang/String;)I

    move-result v0

    if-ltz v0, :cond_7

    const-string v0, "jpg"

    goto :goto_0

    :cond_7
    move-object v0, v3

    .line 1654
    :goto_0
    new-instance v1, Ljava/lang/StringBuilder;

    invoke-direct {v1}, Ljava/lang/StringBuilder;-><init>()V

    invoke-virtual {v1, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    const-string p1, "."

    invoke-virtual {v1, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    invoke-virtual {v1, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    invoke-virtual {v1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    move-result-object p1

    .line 1656
    :cond_8
    new-instance v0, Ljava/io/File;

    invoke-direct {v0, v5, p1}, Ljava/io/File;-><init>(Ljava/io/File;Ljava/lang/String;)V

    .line 1657
    new-instance v1, Ljava/io/FileOutputStream;

    invoke-direct {v1, v0}, Ljava/io/FileOutputStream;-><init>(Ljava/io/File;)V

    .line 1658
    invoke-virtual {v1, p2}, Ljava/io/FileOutputStream;->write([B)V

    .line 1659
    invoke-virtual {v1}, Ljava/io/FileOutputStream;->close()V

    .line 1660
    new-instance p2, Ljava/lang/StringBuilder;

    invoke-direct {p2, v4}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    invoke-virtual {p2, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    invoke-virtual {p2}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    move-result-object p1

    invoke-static {p1}, Landroid/net/Uri;->parse(Ljava/lang/String;)Landroid/net/Uri;

    move-result-object p1

    if-eqz p3, :cond_9

    .line 1661
    invoke-virtual {p3}, Ljava/lang/String;->length()I

    move-result p2

    if-nez p2, :cond_a

    :cond_9
    const-string p3, "application/octet-stream"

    .line 1662
    :cond_a
    iget-object p2, p0, Lapp/youssef/adhkar/Bridge;->act:Landroid/app/Activity;

    new-instance v0, Lapp/youssef/adhkar/Bridge$28;

    invoke-direct {v0, p0, p3, p1}, Lapp/youssef/adhkar/Bridge$28;-><init>(Lapp/youssef/adhkar/Bridge;Ljava/lang/String;Landroid/net/Uri;)V

    invoke-virtual {p2, v0}, Landroid/app/Activity;->runOnUiThread(Ljava/lang/Runnable;)V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    :catchall_0
    return-void
.end method

.method public shareImage(Ljava/lang/String;Ljava/lang/String;)V
    .locals 4
    .annotation runtime Landroid/webkit/JavascriptInterface;
    .end annotation

    const-string v0, "content://app.youssef.adhkar.img/"

    const/16 v1, 0x2c

    .line 841
    :try_start_0
    invoke-virtual {p1, v1}, Ljava/lang/String;->indexOf(I)I

    move-result v1

    if-ltz v1, :cond_0

    add-int/lit8 v1, v1, 0x1

    .line 842
    invoke-virtual {p1, v1}, Ljava/lang/String;->substring(I)Ljava/lang/String;

    move-result-object p1

    :cond_0
    const/4 v1, 0x0

    .line 843
    invoke-static {p1, v1}, Landroid/util/Base64;->decode(Ljava/lang/String;I)[B

    move-result-object p1

    .line 844
    new-instance v1, Ljava/io/File;

    iget-object v2, p0, Lapp/youssef/adhkar/Bridge;->act:Landroid/app/Activity;

    invoke-virtual {v2}, Landroid/app/Activity;->getCacheDir()Ljava/io/File;

    move-result-object v2

    const-string v3, "share"

    invoke-direct {v1, v2, v3}, Ljava/io/File;-><init>(Ljava/io/File;Ljava/lang/String;)V

    .line 845
    invoke-virtual {v1}, Ljava/io/File;->exists()Z

    move-result v2

    if-nez v2, :cond_1

    invoke-virtual {v1}, Ljava/io/File;->mkdirs()Z

    :cond_1
    if-eqz p2, :cond_2

    .line 846
    invoke-virtual {p2}, Ljava/lang/String;->length()I

    move-result v2

    if-nez v2, :cond_3

    :cond_2
    const-string p2, "ayah"

    :cond_3
    new-instance v2, Ljava/lang/StringBuilder;

    invoke-direct {v2}, Ljava/lang/StringBuilder;-><init>()V

    invoke-virtual {v2, p2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    const-string p2, ".png"

    invoke-virtual {v2, p2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    invoke-virtual {v2}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    move-result-object p2

    .line 847
    new-instance v2, Ljava/io/File;

    invoke-direct {v2, v1, p2}, Ljava/io/File;-><init>(Ljava/io/File;Ljava/lang/String;)V

    .line 848
    new-instance v1, Ljava/io/FileOutputStream;

    invoke-direct {v1, v2}, Ljava/io/FileOutputStream;-><init>(Ljava/io/File;)V

    .line 849
    invoke-virtual {v1, p1}, Ljava/io/FileOutputStream;->write([B)V

    .line 850
    invoke-virtual {v1}, Ljava/io/FileOutputStream;->close()V

    .line 851
    new-instance p1, Ljava/lang/StringBuilder;

    invoke-direct {p1, v0}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    invoke-virtual {p1, p2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    invoke-virtual {p1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    move-result-object p1

    invoke-static {p1}, Landroid/net/Uri;->parse(Ljava/lang/String;)Landroid/net/Uri;

    move-result-object p1

    .line 852
    iget-object p2, p0, Lapp/youssef/adhkar/Bridge;->act:Landroid/app/Activity;

    new-instance v0, Lapp/youssef/adhkar/Bridge$19;

    invoke-direct {v0, p0, p1}, Lapp/youssef/adhkar/Bridge$19;-><init>(Lapp/youssef/adhkar/Bridge;Landroid/net/Uri;)V

    invoke-virtual {p2, v0}, Landroid/app/Activity;->runOnUiThread(Ljava/lang/Runnable;)V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    :catchall_0
    return-void
.end method

.method public shareImageAudio(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)V
    .locals 2
    .annotation runtime Landroid/webkit/JavascriptInterface;
    .end annotation

    .line 240
    new-instance v0, Ljava/lang/Thread;

    new-instance v1, Lapp/youssef/adhkar/Bridge$8;

    invoke-direct {v1, p0, p1, p2, p3}, Lapp/youssef/adhkar/Bridge$8;-><init>(Lapp/youssef/adhkar/Bridge;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)V

    invoke-direct {v0, v1}, Ljava/lang/Thread;-><init>(Ljava/lang/Runnable;)V

    .line 273
    invoke-virtual {v0}, Ljava/lang/Thread;->start()V

    return-void
.end method

.method public shareText(Ljava/lang/String;)V
    .locals 2

    .line 869
    :try_start_0
    iget-object v0, p0, Lapp/youssef/adhkar/Bridge;->act:Landroid/app/Activity;

    new-instance v1, Lapp/youssef/adhkar/Bridge$20;

    invoke-direct {v1, p0, p1}, Lapp/youssef/adhkar/Bridge$20;-><init>(Lapp/youssef/adhkar/Bridge;Ljava/lang/String;)V

    invoke-virtual {v0, v1}, Landroid/app/Activity;->runOnUiThread(Ljava/lang/Runnable;)V
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    :catch_0
    return-void
.end method

.method public state(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;
    .locals 1
    .annotation runtime Landroid/webkit/JavascriptInterface;
    .end annotation

    .line 544
    :try_start_0
    invoke-direct {p0}, Lapp/youssef/adhkar/Bridge;->sp()Landroid/content/SharedPreferences;

    move-result-object v0

    invoke-interface {v0, p1, p2}, Landroid/content/SharedPreferences;->getString(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    move-result-object p1
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    return-object p1

    :catch_0
    return-object p2
.end method

.method public testNotification()V
    .locals 2
    .annotation runtime Landroid/webkit/JavascriptInterface;
    .end annotation

    .line 625
    :try_start_0
    iget-object v0, p0, Lapp/youssef/adhkar/Bridge;->act:Landroid/app/Activity;

    new-instance v1, Lapp/youssef/adhkar/Bridge$13;

    invoke-direct {v1, p0}, Lapp/youssef/adhkar/Bridge$13;-><init>(Lapp/youssef/adhkar/Bridge;)V

    invoke-virtual {v0, v1}, Landroid/app/Activity;->runOnUiThread(Ljava/lang/Runnable;)V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    :catchall_0
    return-void
.end method

.method public tilawaBegin(Ljava/lang/String;)V
    .locals 1
    .annotation runtime Landroid/webkit/JavascriptInterface;
    .end annotation

    .line 528
    :try_start_0
    iget-object v0, p0, Lapp/youssef/adhkar/Bridge;->act:Landroid/app/Activity;

    invoke-static {v0, p1}, Lapp/youssef/adhkar/TilawaService;->begin(Landroid/content/Context;Ljava/lang/String;)V
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    :catch_0
    return-void
.end method

.method public tilawaEnd()V
    .locals 1
    .annotation runtime Landroid/webkit/JavascriptInterface;
    .end annotation

    .line 534
    :try_start_0
    iget-object v0, p0, Lapp/youssef/adhkar/Bridge;->act:Landroid/app/Activity;

    invoke-static {v0}, Lapp/youssef/adhkar/TilawaService;->end(Landroid/content/Context;)V
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    :catch_0
    return-void
.end method

.method public tilawaUpdate(Ljava/lang/String;Z)V
    .locals 1
    .annotation runtime Landroid/webkit/JavascriptInterface;
    .end annotation

    .line 531
    :try_start_0
    iget-object v0, p0, Lapp/youssef/adhkar/Bridge;->act:Landroid/app/Activity;

    invoke-static {v0, p1, p2}, Lapp/youssef/adhkar/TilawaService;->update(Landroid/content/Context;Ljava/lang/String;Z)V
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    :catch_0
    return-void
.end method

.method public version()Ljava/lang/String;
    .locals 1
    .annotation runtime Landroid/webkit/JavascriptInterface;
    .end annotation

    const-string v0, "7.0"

    return-object v0
.end method

.method public versionInfo()Ljava/lang/String;
    .locals 3
    .annotation runtime Landroid/webkit/JavascriptInterface;
    .end annotation

    .line 1762
    new-instance v0, Lorg/json/JSONObject;

    invoke-direct {v0}, Lorg/json/JSONObject;-><init>()V

    :try_start_0
    const-string v1, "code"

    .line 1764
    iget-object v2, p0, Lapp/youssef/adhkar/Bridge;->act:Landroid/app/Activity;

    invoke-static {v2}, Lapp/youssef/adhkar/Updates;->installedCode(Landroid/app/Activity;)I

    move-result v2

    invoke-virtual {v0, v1, v2}, Lorg/json/JSONObject;->put(Ljava/lang/String;I)Lorg/json/JSONObject;

    const-string v1, "name"

    .line 1765
    iget-object v2, p0, Lapp/youssef/adhkar/Bridge;->act:Landroid/app/Activity;

    invoke-static {v2}, Lapp/youssef/adhkar/Updates;->installedName(Landroid/app/Activity;)Ljava/lang/String;

    move-result-object v2

    invoke-virtual {v0, v1, v2}, Lorg/json/JSONObject;->put(Ljava/lang/String;Ljava/lang/Object;)Lorg/json/JSONObject;
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 1767
    :catch_0
    invoke-virtual {v0}, Lorg/json/JSONObject;->toString()Ljava/lang/String;

    move-result-object v0

    return-object v0
.end method

.method public saveVideo(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;
    .locals 4
    .annotation runtime Landroid/webkit/JavascriptInterface;
    .end annotation

    # v20.47: مسار MediaStore$Downloads محتاج أندرويد ١٠ (API 29). على أقل من كده
    # الكلاس مش موجود، والاستثناء كان بيطلع "ERR|bridge|exception" من غير سبب.
    sget v1, Landroid/os/Build$VERSION;->SDK_INT:I

    const/16 v2, 0x1d

    if-lt v1, v2, :cond_api_old

    :try_start_9
    iget-object v0, p0, Lapp/youssef/adhkar/Bridge;->act:Landroid/app/Activity;

    invoke-static {v0, p1, p2, p3}, Lapp/youssef/adhkar/Saver;->save(Landroid/app/Activity;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    move-result-object v0
    :try_end_9
    .catch Ljava/lang/Throwable; {:try_start_9 .. :try_end_9} :catch_9

    return-object v0

    :cond_api_old
    new-instance v0, Ljava/lang/StringBuilder;

    invoke-direct {v0}, Ljava/lang/StringBuilder;-><init>()V

    const-string v1, "ERR|api|"

    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    sget v1, Landroid/os/Build$VERSION;->SDK_INT:I

    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    move-result-object v0

    return-object v0

    :catch_9
    move-exception v1

    new-instance v0, Ljava/lang/StringBuilder;

    invoke-direct {v0}, Ljava/lang/StringBuilder;-><init>()V

    const-string v2, "ERR|bridge|"

    invoke-virtual {v0, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    invoke-virtual {v1}, Ljava/lang/Throwable;->toString()Ljava/lang/String;

    move-result-object v1

    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    move-result-object v0

    return-object v0
.end method

.method public openVideo(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;
    .locals 3
    .annotation runtime Landroid/webkit/JavascriptInterface;
    .end annotation

    :try_start_9
    iget-object v0, p0, Lapp/youssef/adhkar/Bridge;->act:Landroid/app/Activity;

    invoke-static {v0, p1, p2}, Lapp/youssef/adhkar/Saver;->open(Landroid/app/Activity;Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    move-result-object v0
    :try_end_9
    .catch Ljava/lang/Throwable; {:try_start_9 .. :try_end_9} :catch_9

    return-object v0

    :catch_9
    move-exception v1

    new-instance v0, Ljava/lang/StringBuilder;

    invoke-direct {v0}, Ljava/lang/StringBuilder;-><init>()V

    const-string v2, "ERR|bridge|"

    invoke-virtual {v0, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    invoke-virtual {v1}, Ljava/lang/Throwable;->toString()Ljava/lang/String;

    move-result-object v1

    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    move-result-object v0

    return-object v0
.end method
