.class public final Lapp/youssef/adhkar/AyahVideo;
.super Ljava/lang/Object;
.source "AyahVideo.java"


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lapp/youssef/adhkar/AyahVideo$Plan;,
        Lapp/youssef/adhkar/AyahVideo$Pcm;
    }
.end annotation


# static fields
.field private static final AUDIO_CH:I = 0x2

.field private static final AUDIO_SR:I = 0xac44

.field private static final FPS:I = 0x3c


# direct methods
.method static bridge synthetic -$$Nest$smfail(Landroid/app/Activity;Ljava/lang/String;)V
    .locals 0

    invoke-static {p0, p1}, Lapp/youssef/adhkar/AyahVideo;->fail(Landroid/app/Activity;Ljava/lang/String;)V

    return-void
.end method

.method static bridge synthetic -$$Nest$smjs(Ljava/lang/String;)V
    .locals 0

    invoke-static {p0}, Lapp/youssef/adhkar/AyahVideo;->js(Ljava/lang/String;)V

    return-void
.end method

.method static bridge synthetic -$$Nest$smmsg(Ljava/lang/Throwable;)Ljava/lang/String;
    .locals 0

    invoke-static {p0}, Lapp/youssef/adhkar/AyahVideo;->msg(Ljava/lang/Throwable;)Ljava/lang/String;

    move-result-object p0

    return-object p0
.end method

.method static bridge synthetic -$$Nest$smrun0(Landroid/app/Activity;Ljava/lang/String;Ljava/lang/String;III)V
    .locals 0

    invoke-static/range {p0 .. p5}, Lapp/youssef/adhkar/AyahVideo;->run0(Landroid/app/Activity;Ljava/lang/String;Ljava/lang/String;III)V

    return-void
.end method

.method static bridge synthetic -$$Nest$smtoast(Landroid/app/Activity;Ljava/lang/String;)V
    .locals 0

    invoke-static {p0, p1}, Lapp/youssef/adhkar/AyahVideo;->toast(Landroid/app/Activity;Ljava/lang/String;)V

    return-void
.end method

.method private constructor <init>()V
    .locals 0

    .line 56
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    return-void
.end method

.method private static buildLayout(Ljava/lang/String;Landroid/graphics/Typeface;IIIII)Landroid/text/Layout;
    .locals 5

    int-to-float p5, p6

    const p6, 0x3d2c0831    # 0.042f

    mul-float/2addr p5, p6

    const/high16 p6, 0x42a80000    # 84.0f

    .line 587
    invoke-static {p6, p5}, Ljava/lang/Math;->min(FF)F

    move-result p5

    const/high16 p6, 0x42080000    # 34.0f

    invoke-static {p6, p5}, Ljava/lang/Math;->max(FF)F

    move-result p5

    float-to-int p5, p5

    const/4 p6, 0x2

    new-array v0, p6, [F

    .line 591
    fill-array-data v0, :array_0

    const/4 v1, 0x0

    const/4 v2, 0x0

    :goto_0
    if-ge v2, p6, :cond_2

    move v3, p5

    :goto_1
    const/16 v4, 0x16

    if-lt v3, v4, :cond_1

    .line 594
    new-instance v1, Landroid/text/TextPaint;

    const/4 v4, 0x1

    invoke-direct {v1, v4}, Landroid/text/TextPaint;-><init>(I)V

    .line 595
    invoke-virtual {v1, p1}, Landroid/text/TextPaint;->setTypeface(Landroid/graphics/Typeface;)Landroid/graphics/Typeface;

    int-to-float v4, v3

    .line 596
    invoke-virtual {v1, v4}, Landroid/text/TextPaint;->setTextSize(F)V

    .line 597
    invoke-virtual {v1, p4}, Landroid/text/TextPaint;->setColor(I)V

    .line 598
    aget v4, v0, v2

    invoke-static {p0, v1, p2, v4}, Lapp/youssef/adhkar/AyahVideo;->mkLayout(Ljava/lang/String;Landroid/text/TextPaint;IF)Landroid/text/Layout;

    move-result-object v1

    .line 600
    invoke-virtual {v1}, Landroid/text/Layout;->getHeight()I

    move-result v4

    if-gt v4, p3, :cond_0

    return-object v1

    :cond_0
    add-int/lit8 v3, v3, -0x2

    goto :goto_1

    :cond_1
    add-int/lit8 v2, v2, 0x1

    goto :goto_0

    :cond_2
    return-object v1

    nop

    :array_0
    .array-data 4
        0x3fb5c28f    # 1.42f
        0x3f970a3d    # 1.18f
    .end array-data
.end method

.method private static buildPcm(Lapp/youssef/adhkar/AyahVideo$Plan;Landroid/app/Activity;)[S
    .locals 17
    .annotation system Ldalvik/annotation/Throws;
        value = {
            Ljava/lang/Exception;
        }
    .end annotation

    move-object/from16 v0, p0

    .line 368
    iget-wide v1, v0, Lapp/youssef/adhkar/AyahVideo$Plan;->total:J

    const-wide/32 v3, 0xac44

    mul-long/2addr v1, v3

    const-wide/16 v5, 0x3e8

    div-long/2addr v1, v5

    long-to-int v1, v1

    const/4 v2, 0x2

    mul-int/2addr v1, v2

    .line 369
    new-array v7, v1, [S

    const/4 v9, 0x0

    .line 371
    :goto_0
    iget v10, v0, Lapp/youssef/adhkar/AyahVideo$Plan;->n:I

    if-ge v9, v10, :cond_7

    .line 372
    iget-object v10, v0, Lapp/youssef/adhkar/AyahVideo$Plan;->files:Ljava/util/ArrayList;

    invoke-virtual {v10, v9}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    move-result-object v10

    check-cast v10, Ljava/io/File;

    invoke-static {v10}, Lapp/youssef/adhkar/AyahVideo;->decode(Ljava/io/File;)Lapp/youssef/adhkar/AyahVideo$Pcm;

    move-result-object v10

    .line 373
    iget-object v11, v0, Lapp/youssef/adhkar/AyahVideo$Plan;->dur:[J

    aget-wide v12, v11, v9

    mul-long/2addr v12, v3

    div-long/2addr v12, v5

    long-to-int v11, v12

    .line 374
    iget-object v12, v0, Lapp/youssef/adhkar/AyahVideo$Plan;->start:[J

    aget-wide v13, v12, v9

    mul-long/2addr v13, v3

    div-long/2addr v13, v5

    long-to-int v12, v13

    .line 375
    iget v13, v10, Lapp/youssef/adhkar/AyahVideo$Pcm;->ch:I

    if-lez v13, :cond_0

    iget-object v13, v10, Lapp/youssef/adhkar/AyahVideo$Pcm;->s:[S

    array-length v13, v13

    iget v14, v10, Lapp/youssef/adhkar/AyahVideo$Pcm;->ch:I

    div-int/2addr v13, v14

    goto :goto_1

    :cond_0
    const/4 v13, 0x0

    :goto_1
    const/4 v14, 0x0

    :goto_2
    if-ge v14, v11, :cond_6

    .line 377
    iget v15, v10, Lapp/youssef/adhkar/AyahVideo$Pcm;->sr:I

    const v5, 0xac44

    if-ne v15, v5, :cond_1

    move/from16 v16, v9

    move v5, v14

    goto :goto_3

    :cond_1
    int-to-long v5, v14

    iget v15, v10, Lapp/youssef/adhkar/AyahVideo$Pcm;->sr:I

    move/from16 v16, v9

    int-to-long v8, v15

    mul-long/2addr v5, v8

    div-long/2addr v5, v3

    long-to-int v5, v5

    :goto_3
    add-int v6, v12, v14

    mul-int/2addr v6, v2

    add-int/lit8 v8, v6, 0x1

    if-lt v8, v1, :cond_2

    goto :goto_7

    :cond_2
    if-ltz v5, :cond_5

    if-lt v5, v13, :cond_3

    goto :goto_5

    .line 381
    :cond_3
    iget v9, v10, Lapp/youssef/adhkar/AyahVideo$Pcm;->ch:I

    if-lt v9, v2, :cond_4

    .line 382
    iget-object v9, v10, Lapp/youssef/adhkar/AyahVideo$Pcm;->s:[S

    iget v15, v10, Lapp/youssef/adhkar/AyahVideo$Pcm;->ch:I

    mul-int/2addr v15, v5

    aget-short v9, v9, v15

    aput-short v9, v7, v6

    .line 383
    iget-object v6, v10, Lapp/youssef/adhkar/AyahVideo$Pcm;->s:[S

    iget v9, v10, Lapp/youssef/adhkar/AyahVideo$Pcm;->ch:I

    mul-int/2addr v5, v9

    add-int/lit8 v5, v5, 0x1

    aget-short v5, v6, v5

    aput-short v5, v7, v8

    goto :goto_4

    .line 385
    :cond_4
    iget-object v9, v10, Lapp/youssef/adhkar/AyahVideo$Pcm;->s:[S

    iget v15, v10, Lapp/youssef/adhkar/AyahVideo$Pcm;->ch:I

    mul-int/2addr v5, v15

    aget-short v5, v9, v5

    .line 386
    aput-short v5, v7, v6

    .line 387
    aput-short v5, v7, v8

    :goto_4
    const/4 v5, 0x0

    goto :goto_6

    :cond_5
    :goto_5
    const/4 v5, 0x0

    .line 380
    aput-short v5, v7, v6

    aput-short v5, v7, v8

    :goto_6
    add-int/lit8 v14, v14, 0x1

    move/from16 v9, v16

    const-wide/16 v5, 0x3e8

    goto :goto_2

    :cond_6
    move/from16 v16, v9

    :goto_7
    const/4 v5, 0x0

    .line 390
    iget-object v6, v0, Lapp/youssef/adhkar/AyahVideo$Plan;->dur:[J

    aget-wide v8, v6, v16

    add-int/lit8 v9, v16, 0x1

    int-to-double v10, v9

    const-wide v12, 0x3fb999999999999aL    # 0.1

    mul-double/2addr v10, v12

    .line 391
    iget v6, v0, Lapp/youssef/adhkar/AyahVideo$Plan;->n:I

    int-to-double v12, v6

    div-double/2addr v10, v12

    const-wide v12, 0x3fc999999999999aL    # 0.2

    add-double/2addr v10, v12

    move-object/from16 v6, p1

    invoke-static {v6, v10, v11}, Lapp/youssef/adhkar/AyahVideo;->progress(Landroid/app/Activity;D)V

    const-wide/16 v5, 0x3e8

    goto/16 :goto_0

    :cond_7
    return-object v7
.end method

.method private static decode(Ljava/io/File;)Lapp/youssef/adhkar/AyahVideo$Pcm;
    .locals 20
    .annotation system Ldalvik/annotation/Throws;
        value = {
            Ljava/lang/Exception;
        }
    .end annotation

    .line 307
    new-instance v0, Landroid/media/MediaExtractor;

    invoke-direct {v0}, Landroid/media/MediaExtractor;-><init>()V

    .line 308
    invoke-virtual/range {p0 .. p0}, Ljava/io/File;->getAbsolutePath()Ljava/lang/String;

    move-result-object v1

    invoke-virtual {v0, v1}, Landroid/media/MediaExtractor;->setDataSource(Ljava/lang/String;)V

    const/4 v1, 0x0

    move v2, v1

    .line 310
    :goto_0
    invoke-virtual {v0}, Landroid/media/MediaExtractor;->getTrackCount()I

    move-result v3

    const-string v4, "mime"

    const/4 v5, -0x1

    if-ge v2, v3, :cond_1

    .line 311
    invoke-virtual {v0, v2}, Landroid/media/MediaExtractor;->getTrackFormat(I)Landroid/media/MediaFormat;

    move-result-object v3

    .line 312
    invoke-virtual {v3, v4}, Landroid/media/MediaFormat;->getString(Ljava/lang/String;)Ljava/lang/String;

    move-result-object v3

    if-eqz v3, :cond_0

    const-string v6, "audio/"

    .line 313
    invoke-virtual {v3, v6}, Ljava/lang/String;->startsWith(Ljava/lang/String;)Z

    move-result v3

    if-eqz v3, :cond_0

    goto :goto_1

    :cond_0
    add-int/lit8 v2, v2, 0x1

    goto :goto_0

    :cond_1
    move v2, v5

    :goto_1
    if-ltz v2, :cond_c

    .line 316
    invoke-virtual {v0, v2}, Landroid/media/MediaExtractor;->selectTrack(I)V

    .line 317
    invoke-virtual {v0, v2}, Landroid/media/MediaExtractor;->getTrackFormat(I)Landroid/media/MediaFormat;

    move-result-object v2

    .line 318
    new-instance v3, Lapp/youssef/adhkar/AyahVideo$Pcm;

    const/4 v6, 0x0

    invoke-direct {v3, v6}, Lapp/youssef/adhkar/AyahVideo$Pcm;-><init>(Lapp/youssef/adhkar/AyahVideo$Pcm-IA;)V

    const-string v7, "sample-rate"

    .line 319
    invoke-virtual {v2, v7}, Landroid/media/MediaFormat;->containsKey(Ljava/lang/String;)Z

    move-result v8

    if-eqz v8, :cond_2

    invoke-virtual {v2, v7}, Landroid/media/MediaFormat;->getInteger(Ljava/lang/String;)I

    move-result v7

    goto :goto_2

    :cond_2
    const v7, 0xac44

    :goto_2
    iput v7, v3, Lapp/youssef/adhkar/AyahVideo$Pcm;->sr:I

    const-string v7, "channel-count"

    .line 320
    invoke-virtual {v2, v7}, Landroid/media/MediaFormat;->containsKey(Ljava/lang/String;)Z

    move-result v8

    const/4 v9, 0x1

    if-eqz v8, :cond_3

    invoke-virtual {v2, v7}, Landroid/media/MediaFormat;->getInteger(Ljava/lang/String;)I

    move-result v7

    goto :goto_3

    :cond_3
    move v7, v9

    :goto_3
    iput v7, v3, Lapp/youssef/adhkar/AyahVideo$Pcm;->ch:I

    .line 321
    invoke-virtual {v2, v4}, Landroid/media/MediaFormat;->getString(Ljava/lang/String;)Ljava/lang/String;

    move-result-object v4

    invoke-static {v4}, Landroid/media/MediaCodec;->createDecoderByType(Ljava/lang/String;)Landroid/media/MediaCodec;

    move-result-object v4

    .line 322
    invoke-virtual {v4, v2, v6, v6, v1}, Landroid/media/MediaCodec;->configure(Landroid/media/MediaFormat;Landroid/view/Surface;Landroid/media/MediaCrypto;I)V

    .line 323
    invoke-virtual {v4}, Landroid/media/MediaCodec;->start()V

    .line 324
    new-instance v2, Ljava/io/ByteArrayOutputStream;

    const/high16 v6, 0x80000

    invoke-direct {v2, v6}, Ljava/io/ByteArrayOutputStream;-><init>(I)V

    .line 325
    new-instance v6, Landroid/media/MediaCodec$BufferInfo;

    invoke-direct {v6}, Landroid/media/MediaCodec$BufferInfo;-><init>()V

    move v7, v1

    move v8, v7

    move/from16 v17, v8

    :goto_4
    if-nez v7, :cond_a

    add-int/lit8 v18, v8, 0x1

    const v10, 0x61a80

    if-ge v8, v10, :cond_a

    const-wide/16 v14, 0x2710

    if-nez v17, :cond_6

    .line 330
    invoke-virtual {v4, v14, v15}, Landroid/media/MediaCodec;->dequeueInputBuffer(J)I

    move-result v11

    if-ltz v11, :cond_6

    .line 332
    invoke-virtual {v4, v11}, Landroid/media/MediaCodec;->getInputBuffer(I)Ljava/nio/ByteBuffer;

    move-result-object v8

    if-nez v8, :cond_4

    move v13, v5

    goto :goto_5

    .line 333
    :cond_4
    invoke-virtual {v0, v8, v1}, Landroid/media/MediaExtractor;->readSampleData(Ljava/nio/ByteBuffer;I)I

    move-result v8

    move v13, v8

    :goto_5
    if-gez v13, :cond_5

    const/4 v12, 0x0

    const/4 v13, 0x0

    const-wide/16 v16, 0x0

    const/4 v8, 0x4

    move-object v10, v4

    move-object/from16 v19, v2

    move-wide v1, v14

    move-wide/from16 v14, v16

    move/from16 v16, v8

    .line 335
    invoke-virtual/range {v10 .. v16}, Landroid/media/MediaCodec;->queueInputBuffer(IIIJI)V

    move/from16 v17, v9

    goto :goto_6

    :cond_5
    move-object/from16 v19, v2

    move-wide v1, v14

    const/4 v12, 0x0

    .line 338
    invoke-virtual {v0}, Landroid/media/MediaExtractor;->getSampleTime()J

    move-result-wide v14

    const/16 v16, 0x0

    move-object v10, v4

    invoke-virtual/range {v10 .. v16}, Landroid/media/MediaCodec;->queueInputBuffer(IIIJI)V

    .line 339
    invoke-virtual {v0}, Landroid/media/MediaExtractor;->advance()Z

    goto :goto_6

    :cond_6
    move-object/from16 v19, v2

    move-wide v1, v14

    .line 343
    :goto_6
    invoke-virtual {v4, v6, v1, v2}, Landroid/media/MediaCodec;->dequeueOutputBuffer(Landroid/media/MediaCodec$BufferInfo;J)I

    move-result v1

    if-ltz v1, :cond_9

    .line 345
    invoke-virtual {v4, v1}, Landroid/media/MediaCodec;->getOutputBuffer(I)Ljava/nio/ByteBuffer;

    move-result-object v2

    if-eqz v2, :cond_7

    .line 346
    iget v8, v6, Landroid/media/MediaCodec$BufferInfo;->size:I

    if-lez v8, :cond_7

    .line 347
    iget v8, v6, Landroid/media/MediaCodec$BufferInfo;->offset:I

    invoke-virtual {v2, v8}, Ljava/nio/ByteBuffer;->position(I)Ljava/nio/Buffer;

    move-result-object v8

    check-cast v8, Ljava/nio/ByteBuffer;

    .line 348
    iget v8, v6, Landroid/media/MediaCodec$BufferInfo;->offset:I

    iget v10, v6, Landroid/media/MediaCodec$BufferInfo;->size:I

    add-int/2addr v8, v10

    invoke-virtual {v2, v8}, Ljava/nio/ByteBuffer;->limit(I)Ljava/nio/Buffer;

    move-result-object v8

    check-cast v8, Ljava/nio/ByteBuffer;

    .line 349
    iget v8, v6, Landroid/media/MediaCodec$BufferInfo;->size:I

    new-array v10, v8, [B

    .line 350
    invoke-virtual {v2, v10}, Ljava/nio/ByteBuffer;->get([B)Ljava/nio/ByteBuffer;

    move-object/from16 v2, v19

    const/4 v11, 0x0

    .line 351
    invoke-virtual {v2, v10, v11, v8}, Ljava/io/ByteArrayOutputStream;->write([BII)V

    goto :goto_7

    :cond_7
    move-object/from16 v2, v19

    const/4 v11, 0x0

    .line 353
    :goto_7
    iget v8, v6, Landroid/media/MediaCodec$BufferInfo;->flags:I

    and-int/lit8 v8, v8, 0x4

    if-eqz v8, :cond_8

    move v7, v9

    .line 354
    :cond_8
    invoke-virtual {v4, v1, v11}, Landroid/media/MediaCodec;->releaseOutputBuffer(IZ)V

    goto :goto_8

    :cond_9
    move-object/from16 v2, v19

    const/4 v11, 0x0

    :goto_8
    move v1, v11

    move/from16 v8, v18

    goto/16 :goto_4

    :cond_a
    move v11, v1

    .line 357
    :try_start_0
    invoke-virtual {v4}, Landroid/media/MediaCodec;->stop()V
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 358
    :catch_0
    :try_start_1
    invoke-virtual {v4}, Landroid/media/MediaCodec;->release()V
    :try_end_1
    .catch Ljava/lang/Exception; {:try_start_1 .. :try_end_1} :catch_1

    .line 359
    :catch_1
    :try_start_2
    invoke-virtual {v0}, Landroid/media/MediaExtractor;->release()V
    :try_end_2
    .catch Ljava/lang/Exception; {:try_start_2 .. :try_end_2} :catch_2

    .line 360
    :catch_2
    invoke-virtual {v2}, Ljava/io/ByteArrayOutputStream;->toByteArray()[B

    move-result-object v0

    .line 361
    array-length v1, v0

    div-int/lit8 v1, v1, 0x2

    new-array v1, v1, [S

    iput-object v1, v3, Lapp/youssef/adhkar/AyahVideo$Pcm;->s:[S

    move v1, v11

    .line 362
    :goto_9
    iget-object v2, v3, Lapp/youssef/adhkar/AyahVideo$Pcm;->s:[S

    array-length v2, v2

    if-ge v1, v2, :cond_b

    iget-object v2, v3, Lapp/youssef/adhkar/AyahVideo$Pcm;->s:[S

    mul-int/lit8 v4, v1, 0x2

    aget-byte v5, v0, v4

    and-int/lit16 v5, v5, 0xff

    add-int/2addr v4, v9

    aget-byte v4, v0, v4

    shl-int/lit8 v4, v4, 0x8

    or-int/2addr v4, v5

    int-to-short v4, v4

    aput-short v4, v2, v1

    add-int/lit8 v1, v1, 0x1

    goto :goto_9

    :cond_b
    return-object v3

    .line 315
    :cond_c
    invoke-virtual {v0}, Landroid/media/MediaExtractor;->release()V

    new-instance v0, Ljava/lang/Exception;

    const-string v1, "no-audio-track"

    invoke-direct {v0, v1}, Ljava/lang/Exception;-><init>(Ljava/lang/String;)V

    throw v0
.end method

.method private static download(Ljava/lang/String;Ljava/io/File;)V
    .locals 6
    .annotation system Ldalvik/annotation/Throws;
        value = {
            Ljava/lang/Exception;
        }
    .end annotation

    .line 263
    invoke-virtual {p1}, Ljava/io/File;->exists()Z

    move-result v0

    if-eqz v0, :cond_0

    invoke-virtual {p1}, Ljava/io/File;->length()J

    move-result-wide v0

    const-wide/16 v2, 0x7d0

    cmp-long v0, v0, v2

    if-lez v0, :cond_0

    return-void

    :cond_0
    if-eqz p0, :cond_5

    .line 264
    invoke-virtual {p0}, Ljava/lang/String;->length()I

    move-result v0

    const/16 v1, 0x8

    if-lt v0, v1, :cond_5

    .line 265
    new-instance v0, Ljava/net/URL;

    invoke-direct {v0, p0}, Ljava/net/URL;-><init>(Ljava/lang/String;)V

    invoke-virtual {v0}, Ljava/net/URL;->openConnection()Ljava/net/URLConnection;

    move-result-object p0

    check-cast p0, Ljava/net/HttpURLConnection;

    const/16 v0, 0x3a98

    .line 266
    invoke-virtual {p0, v0}, Ljava/net/HttpURLConnection;->setConnectTimeout(I)V

    const/16 v0, 0x7530

    .line 267
    invoke-virtual {p0, v0}, Ljava/net/HttpURLConnection;->setReadTimeout(I)V

    .line 268
    invoke-virtual {p0}, Ljava/net/HttpURLConnection;->getResponseCode()I

    move-result v0

    const/16 v1, 0xc8

    if-ne v0, v1, :cond_4

    .line 270
    invoke-virtual {p0}, Ljava/net/HttpURLConnection;->getInputStream()Ljava/io/InputStream;

    move-result-object p0

    .line 271
    new-instance v0, Ljava/io/FileOutputStream;

    invoke-direct {v0, p1}, Ljava/io/FileOutputStream;-><init>(Ljava/io/File;)V

    const v1, 0x8000

    new-array v1, v1, [B

    const-wide/16 v2, 0x0

    .line 275
    :cond_1
    invoke-virtual {p0, v1}, Ljava/io/InputStream;->read([B)I

    move-result v4

    if-lez v4, :cond_2

    const/4 v5, 0x0

    .line 276
    invoke-virtual {v0, v1, v5, v4}, Ljava/io/FileOutputStream;->write([BII)V

    int-to-long v4, v4

    add-long/2addr v2, v4

    const-wide/32 v4, 0xc00000

    cmp-long v4, v2, v4

    if-lez v4, :cond_1

    .line 280
    :cond_2
    invoke-virtual {v0}, Ljava/io/FileOutputStream;->close()V

    .line 281
    invoke-virtual {p0}, Ljava/io/InputStream;->close()V

    .line 282
    invoke-virtual {p1}, Ljava/io/File;->length()J

    move-result-wide p0

    const-wide/16 v0, 0x1f4

    cmp-long p0, p0, v0

    if-ltz p0, :cond_3

    return-void

    :cond_3
    new-instance p0, Ljava/lang/Exception;

    const-string p1, "short-audio"

    invoke-direct {p0, p1}, Ljava/lang/Exception;-><init>(Ljava/lang/String;)V

    throw p0

    .line 269
    :cond_4
    new-instance p0, Ljava/lang/Exception;

    new-instance p1, Ljava/lang/StringBuilder;

    const-string v1, "http-"

    invoke-direct {p1, v1}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    invoke-virtual {p1, v0}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    invoke-virtual {p1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    move-result-object p1

    invoke-direct {p0, p1}, Ljava/lang/Exception;-><init>(Ljava/lang/String;)V

    throw p0

    .line 264
    :cond_5
    new-instance p0, Ljava/lang/Exception;

    const-string p1, "bad-url"

    invoke-direct {p0, p1}, Ljava/lang/Exception;-><init>(Ljava/lang/String;)V

    throw p0
.end method

.method private static drawFrame(Landroid/graphics/Canvas;Landroid/graphics/Bitmap;IILapp/youssef/adhkar/AyahVideo$Plan;[Landroid/text/Layout;[[[FLandroid/graphics/Typeface;[ILandroid/graphics/Paint;Landroid/text/TextPaint;J)V
    .locals 29

    move-object/from16 v6, p0

    move/from16 v7, p2

    move-object/from16 v8, p4

    move-object/from16 v9, p9

    move-object/from16 v10, p10

    move-wide/from16 v0, p11

    const/4 v11, 0x0

    const/4 v12, 0x0

    move-object/from16 v2, p1

    .line 737
    invoke-virtual {v6, v2, v11, v11, v12}, Landroid/graphics/Canvas;->drawBitmap(Landroid/graphics/Bitmap;FFLandroid/graphics/Paint;)V

    .line 738
    iget-object v2, v8, Lapp/youssef/adhkar/AyahVideo$Plan;->start:[J

    invoke-static {v2, v0, v1}, Lapp/youssef/adhkar/AnimMath;->segAt([JJ)I

    move-result v13

    if-ltz v13, :cond_c

    .line 739
    iget v2, v8, Lapp/youssef/adhkar/AyahVideo$Plan;->n:I

    if-lt v13, v2, :cond_0

    goto/16 :goto_7

    .line 740
    :cond_0
    iget-object v2, v8, Lapp/youssef/adhkar/AyahVideo$Plan;->start:[J

    iget-object v3, v8, Lapp/youssef/adhkar/AyahVideo$Plan;->dur:[J

    invoke-static {v2, v3, v13, v0, v1}, Lapp/youssef/adhkar/AnimMath;->local([J[JIJ)J

    move-result-wide v14

    .line 741
    iget-object v2, v8, Lapp/youssef/adhkar/AyahVideo$Plan;->dur:[J

    aget-wide v3, v2, v13

    invoke-static {v14, v15, v3, v4}, Lapp/youssef/adhkar/AnimMath;->alpha(JJ)F

    move-result v2

    .line 742
    iget-object v3, v8, Lapp/youssef/adhkar/AyahVideo$Plan;->dur:[J

    aget-wide v4, v3, v13

    invoke-static {v14, v15, v4, v5}, Lapp/youssef/adhkar/AnimMath;->scale(JJ)F

    move-result v16

    .line 745
    iget-wide v3, v8, Lapp/youssef/adhkar/AyahVideo$Plan;->total:J

    invoke-static {v0, v1, v3, v4}, Lapp/youssef/adhkar/AnimMath;->progress(JJ)F

    move-result v0

    .line 746
    sget-object v1, Landroid/graphics/Paint$Style;->FILL:Landroid/graphics/Paint$Style;

    invoke-virtual {v9, v1}, Landroid/graphics/Paint;->setStyle(Landroid/graphics/Paint$Style;)V

    const/16 v17, 0x3

    .line 747
    aget v1, p8, v17

    invoke-virtual {v9, v1}, Landroid/graphics/Paint;->setColor(I)V

    const/16 v1, 0xd2

    .line 748
    invoke-virtual {v9, v1}, Landroid/graphics/Paint;->setAlpha(I)V

    move/from16 v1, p3

    int-to-float v5, v1

    const v1, 0x3f67ae14    # 0.905f

    mul-float/2addr v1, v5

    int-to-float v4, v7

    const v3, 0x3f47ae14    # 0.78f

    mul-float/2addr v3, v4

    .line 751
    new-instance v12, Landroid/graphics/RectF;

    const v18, 0x3f63d70a    # 0.89f

    mul-float v11, v4, v18

    mul-float/2addr v3, v0

    sub-float v0, v11, v3

    const v3, 0x3ad1b717    # 0.0016f

    mul-float/2addr v3, v5

    const/high16 v10, 0x40000000    # 2.0f

    invoke-static {v10, v3}, Ljava/lang/Math;->max(FF)F

    move-result v3

    add-float/2addr v3, v1

    invoke-direct {v12, v0, v1, v11, v3}, Landroid/graphics/RectF;-><init>(FFFF)V

    const v0, 0x3a83126f    # 0.001f

    mul-float/2addr v0, v5

    invoke-virtual {v6, v12, v0, v0, v9}, Landroid/graphics/Canvas;->drawRoundRect(Landroid/graphics/RectF;FFLandroid/graphics/Paint;)V

    .line 754
    aget-object v11, p5, v13

    if-nez v11, :cond_1

    return-void

    .line 756
    :cond_1
    invoke-virtual {v11}, Landroid/text/Layout;->getHeight()I

    move-result v0

    const v1, 0x3ee8f5c3    # 0.455f

    mul-float v12, v5, v1

    const/high16 v1, 0x437f0000    # 255.0f

    mul-float/2addr v2, v1

    float-to-int v3, v2

    if-gtz v3, :cond_2

    return-void

    .line 762
    :cond_2
    sget-object v1, Landroid/graphics/Paint$Style;->STROKE:Landroid/graphics/Paint$Style;

    invoke-virtual {v9, v1}, Landroid/graphics/Paint;->setStyle(Landroid/graphics/Paint$Style;)V

    const v1, 0x3aebedfa    # 0.0018f

    mul-float/2addr v1, v4

    const/high16 v2, 0x3fc00000    # 1.5f

    .line 763
    invoke-static {v2, v1}, Ljava/lang/Math;->max(FF)F

    move-result v1

    invoke-virtual {v9, v1}, Landroid/graphics/Paint;->setStrokeWidth(F)V

    .line 764
    aget v1, p8, v17

    invoke-virtual {v9, v1}, Landroid/graphics/Paint;->setColor(I)V

    int-to-float v1, v3

    const/high16 v18, 0x3f400000    # 0.75f

    mul-float v2, v1, v18

    float-to-int v2, v2

    .line 765
    invoke-virtual {v9, v2}, Landroid/graphics/Paint;->setAlpha(I)V

    int-to-float v0, v0

    const/high16 v18, 0x3f000000    # 0.5f

    mul-float v19, v0, v18

    sub-float v2, v12, v19

    const v0, 0x3d6147ae    # 0.055f

    mul-float/2addr v0, v5

    sub-float v0, v2, v0

    const v20, 0x3c9374bc    # 0.018f

    mul-float v20, v20, v4

    .line 768
    new-instance v10, Landroid/graphics/Path;

    invoke-direct {v10}, Landroid/graphics/Path;-><init>()V

    move-wide/from16 v21, v14

    mul-float v14, v4, v18

    sub-float v15, v0, v20

    .line 769
    invoke-virtual {v10, v14, v15}, Landroid/graphics/Path;->moveTo(FF)V

    add-float v15, v14, v20

    .line 770
    invoke-virtual {v10, v15, v0}, Landroid/graphics/Path;->lineTo(FF)V

    add-float v15, v0, v20

    .line 771
    invoke-virtual {v10, v14, v15}, Landroid/graphics/Path;->lineTo(FF)V

    sub-float v15, v14, v20

    .line 772
    invoke-virtual {v10, v15, v0}, Landroid/graphics/Path;->lineTo(FF)V

    .line 773
    invoke-virtual {v10}, Landroid/graphics/Path;->close()V

    .line 774
    invoke-virtual {v6, v10, v9}, Landroid/graphics/Canvas;->drawPath(Landroid/graphics/Path;Landroid/graphics/Paint;)V

    const v10, 0x3e23d70a    # 0.16f

    mul-float/2addr v10, v4

    sub-float v15, v14, v10

    const v23, 0x4019999a    # 2.4f

    mul-float v20, v20, v23

    sub-float v23, v14, v20

    move/from16 v24, v0

    move-object/from16 v0, p0

    move/from16 v25, v1

    move v1, v15

    move v15, v2

    move/from16 v2, v24

    move v9, v3

    move/from16 v3, v23

    move/from16 v23, v4

    move/from16 v4, v24

    move/from16 v26, v5

    move-object/from16 v5, p9

    .line 775
    invoke-virtual/range {v0 .. v5}, Landroid/graphics/Canvas;->drawLine(FFFFLandroid/graphics/Paint;)V

    add-float v1, v14, v20

    add-float v3, v14, v10

    .line 776
    invoke-virtual/range {v0 .. v5}, Landroid/graphics/Canvas;->drawLine(FFFFLandroid/graphics/Paint;)V

    .line 779
    invoke-virtual {v11}, Landroid/text/Layout;->getWidth()I

    move-result v0

    const v1, 0x3f666666    # 0.9f

    mul-float v4, v23, v1

    const/4 v2, 0x1

    .line 782
    invoke-static {v2, v0}, Ljava/lang/Math;->max(II)I

    move-result v3

    int-to-float v3, v3

    div-float/2addr v4, v3

    cmpl-float v3, v16, v4

    if-lez v3, :cond_3

    goto :goto_0

    :cond_3
    move/from16 v4, v16

    .line 784
    :goto_0
    invoke-virtual/range {p0 .. p0}, Landroid/graphics/Canvas;->save()I

    .line 785
    invoke-virtual {v6, v14, v12}, Landroid/graphics/Canvas;->translate(FF)V

    .line 786
    invoke-virtual {v6, v4, v4}, Landroid/graphics/Canvas;->scale(FF)V

    neg-int v3, v7

    int-to-float v3, v3

    mul-float v3, v3, v18

    neg-float v4, v12

    .line 787
    invoke-virtual {v6, v3, v4}, Landroid/graphics/Canvas;->translate(FF)V

    sub-int v3, v7, v0

    int-to-float v3, v3

    mul-float v3, v3, v18

    .line 788
    invoke-virtual {v6, v3, v15}, Landroid/graphics/Canvas;->translate(FF)V

    .line 789
    iget-object v3, v8, Lapp/youssef/adhkar/AyahVideo$Plan;->wt0:[[J

    aget-object v3, v3, v13

    iget-object v4, v8, Lapp/youssef/adhkar/AyahVideo$Plan;->wt1:[[J

    aget-object v4, v4, v13

    move-wide/from16 v1, v21

    invoke-static {v3, v4, v1, v2}, Lapp/youssef/adhkar/AyahVideo;->wordAt([J[JJ)I

    move-result v3

    .line 791
    invoke-virtual {v11}, Landroid/text/Layout;->getPaint()Landroid/text/TextPaint;

    move-result-object v4

    const/4 v5, 0x2

    aget v7, p8, v5

    invoke-virtual {v4, v7}, Landroid/text/TextPaint;->setColor(I)V

    .line 792
    invoke-virtual {v11}, Landroid/text/Layout;->getPaint()Landroid/text/TextPaint;

    move-result-object v4

    const v7, 0x3e6147ae    # 0.22f

    mul-float v7, v7, v25

    float-to-int v7, v7

    invoke-virtual {v4, v7}, Landroid/text/TextPaint;->setAlpha(I)V

    .line 793
    invoke-virtual {v11, v6}, Landroid/text/Layout;->draw(Landroid/graphics/Canvas;)V

    if-ltz v3, :cond_9

    .line 794
    iget-object v7, v8, Lapp/youssef/adhkar/AyahVideo$Plan;->wcs:[[I

    if-eqz v7, :cond_9

    iget-object v7, v8, Lapp/youssef/adhkar/AyahVideo$Plan;->wcs:[[I

    aget-object v7, v7, v13

    if-eqz v7, :cond_9

    iget-object v7, v8, Lapp/youssef/adhkar/AyahVideo$Plan;->wcs:[[I

    aget-object v7, v7, v13

    array-length v7, v7

    if-ge v3, v7, :cond_9

    .line 795
    iget-object v7, v8, Lapp/youssef/adhkar/AyahVideo$Plan;->wcs:[[I

    aget-object v7, v7, v13

    aget v7, v7, v3

    invoke-virtual {v11}, Landroid/text/Layout;->getText()Ljava/lang/CharSequence;

    move-result-object v10

    invoke-interface {v10}, Ljava/lang/CharSequence;->length()I

    move-result v10

    const/4 v15, 0x1

    sub-int/2addr v10, v15

    const/4 v15, 0x0

    invoke-static {v15, v10}, Ljava/lang/Math;->max(II)I

    move-result v10

    invoke-static {v7, v10}, Ljava/lang/Math;->min(II)I

    move-result v7

    invoke-virtual {v11, v7}, Landroid/text/Layout;->getLineForOffset(I)I

    move-result v7

    .line 796
    invoke-virtual {v11, v7}, Landroid/text/Layout;->getLineTop(I)I

    move-result v10

    int-to-float v10, v10

    invoke-virtual {v11, v7}, Landroid/text/Layout;->getLineBottom(I)I

    move-result v5

    int-to-float v5, v5

    .line 797
    aget-object v16, p6, v13

    if-eqz v16, :cond_4

    aget-object v16, v16, v3

    goto :goto_1

    :cond_4
    const/16 v16, 0x0

    :goto_1
    if-eqz v16, :cond_5

    .line 798
    aget v7, v16, v15

    const/16 v20, 0x1

    aget v4, v16, v20

    invoke-static {v7, v4}, Ljava/lang/Math;->max(FF)F

    move-result v4

    goto :goto_2

    :cond_5
    const/16 v20, 0x1

    invoke-virtual {v11, v7}, Landroid/text/Layout;->getLineRight(I)F

    move-result v4

    :goto_2
    if-eqz v16, :cond_6

    .line 799
    aget v7, v16, v15

    aget v15, v16, v20

    invoke-static {v7, v15}, Ljava/lang/Math;->min(FF)F

    move-result v7

    goto :goto_3

    :cond_6
    move v7, v4

    .line 801
    :goto_3
    iget-object v15, v8, Lapp/youssef/adhkar/AyahVideo$Plan;->wt0:[[J

    aget-object v15, v15, v13

    aget-wide v20, v15, v3

    iget-object v15, v8, Lapp/youssef/adhkar/AyahVideo$Plan;->wt1:[[J

    aget-object v15, v15, v13

    aget-wide v27, v15, v3

    cmp-long v3, v27, v20

    move/from16 p11, v14

    if-lez v3, :cond_7

    sub-long v14, v1, v20

    long-to-float v3, v14

    sub-long v14, v27, v20

    long-to-float v14, v14

    div-float/2addr v3, v14

    const/high16 v14, 0x3f800000    # 1.0f

    .line 802
    invoke-static {v14, v3}, Ljava/lang/Math;->min(FF)F

    move-result v3

    const/4 v14, 0x0

    invoke-static {v14, v3}, Ljava/lang/Math;->max(FF)F

    move-result v3

    goto :goto_4

    :cond_7
    const/4 v14, 0x0

    const/high16 v3, 0x3f800000    # 1.0f

    .line 803
    :goto_4
    invoke-virtual {v11}, Landroid/text/Layout;->getPaint()Landroid/text/TextPaint;

    move-result-object v15

    const/16 v16, 0x2

    aget v14, p8, v16

    invoke-virtual {v15, v14}, Landroid/text/TextPaint;->setColor(I)V

    .line 804
    invoke-virtual {v11}, Landroid/text/Layout;->getPaint()Landroid/text/TextPaint;

    move-result-object v14

    invoke-virtual {v14, v9}, Landroid/text/TextPaint;->setAlpha(I)V

    const/4 v9, 0x0

    cmpl-float v14, v10, v9

    const/high16 v9, 0x41200000    # 10.0f

    if-lez v14, :cond_8

    .line 806
    invoke-virtual/range {p0 .. p0}, Landroid/graphics/Canvas;->save()I

    int-to-float v14, v0

    add-float/2addr v14, v9

    const/high16 v15, -0x3ee00000    # -10.0f

    invoke-virtual {v6, v15, v15, v14, v10}, Landroid/graphics/Canvas;->clipRect(FFFF)Z

    invoke-virtual {v11, v6}, Landroid/text/Layout;->draw(Landroid/graphics/Canvas;)V

    invoke-virtual/range {p0 .. p0}, Landroid/graphics/Canvas;->restore()V

    .line 808
    :cond_8
    invoke-virtual/range {p0 .. p0}, Landroid/graphics/Canvas;->save()I

    const/high16 v14, 0x40000000    # 2.0f

    sub-float/2addr v10, v14

    int-to-float v0, v0

    add-float/2addr v0, v9

    add-float/2addr v5, v14

    .line 809
    invoke-virtual {v6, v4, v10, v0, v5}, Landroid/graphics/Canvas;->clipRect(FFFF)Z

    .line 810
    invoke-virtual {v11, v6}, Landroid/text/Layout;->draw(Landroid/graphics/Canvas;)V

    .line 811
    invoke-virtual/range {p0 .. p0}, Landroid/graphics/Canvas;->restore()V

    const/4 v0, 0x0

    cmpl-float v9, v3, v0

    if-lez v9, :cond_a

    .line 813
    invoke-virtual/range {p0 .. p0}, Landroid/graphics/Canvas;->save()I

    sub-float v0, v4, v7

    mul-float/2addr v0, v3

    sub-float v0, v4, v0

    .line 814
    invoke-virtual {v6, v0, v10, v4, v5}, Landroid/graphics/Canvas;->clipRect(FFFF)Z

    .line 815
    invoke-virtual {v11, v6}, Landroid/text/Layout;->draw(Landroid/graphics/Canvas;)V

    .line 816
    invoke-virtual/range {p0 .. p0}, Landroid/graphics/Canvas;->restore()V

    goto :goto_5

    :cond_9
    move/from16 p11, v14

    .line 819
    invoke-virtual {v11}, Landroid/text/Layout;->getPaint()Landroid/text/TextPaint;

    move-result-object v0

    const/4 v3, 0x2

    aget v3, p8, v3

    invoke-virtual {v0, v3}, Landroid/text/TextPaint;->setColor(I)V

    .line 820
    invoke-virtual {v11}, Landroid/text/Layout;->getPaint()Landroid/text/TextPaint;

    move-result-object v0

    invoke-virtual {v0, v9}, Landroid/text/TextPaint;->setAlpha(I)V

    .line 821
    invoke-virtual {v11, v6}, Landroid/text/Layout;->draw(Landroid/graphics/Canvas;)V

    .line 823
    :cond_a
    :goto_5
    invoke-virtual/range {p0 .. p0}, Landroid/graphics/Canvas;->restore()V

    add-float v12, v12, v19

    const v0, 0x3d6d9168    # 0.058f

    mul-float v5, v26, v0

    add-float/2addr v12, v5

    const v0, 0x3c8f5c29    # 0.0175f

    mul-float v5, v26, v0

    .line 829
    iget-object v0, v8, Lapp/youssef/adhkar/AyahVideo$Plan;->wt0:[[J

    aget-object v0, v0, v13

    if-eqz v0, :cond_b

    iget-object v0, v8, Lapp/youssef/adhkar/AyahVideo$Plan;->wt0:[[J

    aget-object v0, v0, v13

    array-length v0, v0

    if-lez v0, :cond_b

    .line 830
    iget-object v0, v8, Lapp/youssef/adhkar/AyahVideo$Plan;->wt0:[[J

    aget-object v0, v0, v13

    array-length v0, v0

    const/4 v3, 0x1

    sub-int/2addr v0, v3

    .line 831
    iget-object v3, v8, Lapp/youssef/adhkar/AyahVideo$Plan;->wt0:[[J

    aget-object v3, v3, v13

    aget-wide v9, v3, v0

    iget-object v3, v8, Lapp/youssef/adhkar/AyahVideo$Plan;->wt1:[[J

    aget-object v3, v3, v13

    aget-wide v14, v3, v0

    cmp-long v0, v14, v9

    if-lez v0, :cond_b

    sub-long v0, v1, v9

    long-to-float v0, v0

    sub-long/2addr v14, v9

    long-to-float v1, v14

    div-float/2addr v0, v1

    const/high16 v1, 0x3f800000    # 1.0f

    .line 832
    invoke-static {v1, v0}, Ljava/lang/Math;->min(FF)F

    move-result v0

    const/4 v1, 0x0

    invoke-static {v1, v0}, Ljava/lang/Math;->max(FF)F

    move-result v4

    goto :goto_6

    :cond_b
    const/high16 v1, 0x3f800000    # 1.0f

    move v4, v1

    .line 834
    :goto_6
    sget-object v0, Landroid/graphics/Paint$Style;->STROKE:Landroid/graphics/Paint$Style;

    move-object/from16 v1, p9

    invoke-virtual {v1, v0}, Landroid/graphics/Paint;->setStyle(Landroid/graphics/Paint$Style;)V

    const v0, 0x3b03126f    # 0.002f

    mul-float v0, v0, v23

    const/high16 v2, 0x3fc00000    # 1.5f

    .line 835
    invoke-static {v2, v0}, Ljava/lang/Math;->max(FF)F

    move-result v0

    invoke-virtual {v1, v0}, Landroid/graphics/Paint;->setStrokeWidth(F)V

    .line 836
    aget v0, p8, v17

    invoke-virtual {v1, v0}, Landroid/graphics/Paint;->setColor(I)V

    const v0, 0x3f666666    # 0.9f

    mul-float v0, v0, v25

    mul-float/2addr v0, v4

    float-to-int v0, v0

    .line 837
    invoke-virtual {v1, v0}, Landroid/graphics/Paint;->setAlpha(I)V

    move/from16 v4, p11

    .line 838
    invoke-virtual {v6, v4, v12, v5, v1}, Landroid/graphics/Canvas;->drawCircle(FFFLandroid/graphics/Paint;)V

    .line 839
    iget-object v1, v8, Lapp/youssef/adhkar/AyahVideo$Plan;->label:[Ljava/lang/String;

    aget-object v1, v1, v13

    if-eqz v1, :cond_c

    iget-object v1, v8, Lapp/youssef/adhkar/AyahVideo$Plan;->label:[Ljava/lang/String;

    aget-object v1, v1, v13

    invoke-virtual {v1}, Ljava/lang/String;->length()I

    move-result v1

    if-lez v1, :cond_c

    .line 840
    aget v1, p8, v17

    move-object/from16 v2, p10

    invoke-virtual {v2, v1}, Landroid/text/TextPaint;->setColor(I)V

    .line 841
    invoke-virtual {v2, v0}, Landroid/text/TextPaint;->setAlpha(I)V

    const v0, 0x3f866666    # 1.05f

    mul-float/2addr v5, v0

    .line 842
    invoke-virtual {v2, v5}, Landroid/text/TextPaint;->setTextSize(F)V

    .line 843
    invoke-virtual/range {p10 .. p10}, Landroid/text/TextPaint;->getFontMetrics()Landroid/graphics/Paint$FontMetrics;

    move-result-object v0

    .line 844
    iget-object v1, v8, Lapp/youssef/adhkar/AyahVideo$Plan;->label:[Ljava/lang/String;

    aget-object v1, v1, v13

    iget v3, v0, Landroid/graphics/Paint$FontMetrics;->ascent:F

    iget v0, v0, Landroid/graphics/Paint$FontMetrics;->descent:F

    add-float/2addr v3, v0

    mul-float v3, v3, v18

    sub-float/2addr v12, v3

    invoke-virtual {v6, v1, v4, v12, v2}, Landroid/graphics/Canvas;->drawText(Ljava/lang/String;FFLandroid/graphics/Paint;)V

    :cond_c
    :goto_7
    return-void
.end method

.method private static drawStatic(Landroid/graphics/Canvas;II[IZLjava/lang/String;Ljava/lang/String;)V
    .locals 26

    move-object/from16 v6, p0

    move-object/from16 v7, p5

    move-object/from16 v8, p6

    .line 626
    new-instance v9, Landroid/graphics/Paint;

    const/4 v10, 0x1

    invoke-direct {v9, v10}, Landroid/graphics/Paint;-><init>(I)V

    .line 628
    new-instance v0, Landroid/graphics/LinearGradient;

    const/4 v12, 0x0

    const/4 v13, 0x0

    move/from16 v1, p1

    int-to-float v5, v1

    const v1, 0x3ecccccd    # 0.4f

    mul-float v14, v5, v1

    move/from16 v1, p2

    int-to-float v4, v1

    const/4 v3, 0x0

    aget v16, p3, v3

    aget v17, p3, v10

    sget-object v18, Landroid/graphics/Shader$TileMode;->CLAMP:Landroid/graphics/Shader$TileMode;

    move-object v11, v0

    move v15, v4

    invoke-direct/range {v11 .. v18}, Landroid/graphics/LinearGradient;-><init>(FFFFIILandroid/graphics/Shader$TileMode;)V

    invoke-virtual {v9, v0}, Landroid/graphics/Paint;->setShader(Landroid/graphics/Shader;)Landroid/graphics/Shader;

    const/4 v1, 0x0

    const/4 v2, 0x0

    move-object/from16 v0, p0

    move v11, v3

    move v3, v5

    move v12, v4

    move v13, v5

    move-object v5, v9

    .line 629
    invoke-virtual/range {v0 .. v5}, Landroid/graphics/Canvas;->drawRect(FFFFLandroid/graphics/Paint;)V

    const/4 v0, 0x0

    .line 630
    invoke-virtual {v9, v0}, Landroid/graphics/Paint;->setShader(Landroid/graphics/Shader;)Landroid/graphics/Shader;

    .line 633
    new-instance v1, Landroid/graphics/Paint;

    invoke-direct {v1, v10}, Landroid/graphics/Paint;-><init>(I)V

    .line 634
    new-instance v2, Landroid/graphics/RadialGradient;

    const/high16 v3, 0x3f000000    # 0.5f

    mul-float v9, v13, v3

    const v3, 0x3ee147ae    # 0.44f

    mul-float v4, v12, v3

    const v3, 0x3eeb851f    # 0.46f

    mul-float/2addr v3, v12

    if-eqz p4, :cond_0

    const v5, 0x552c7a63

    .line 635
    filled-new-array {v5, v11}, [I

    move-result-object v5

    goto :goto_0

    :cond_0
    const v5, 0x33ffffff

    const v14, 0xffffff

    filled-new-array {v5, v14}, [I

    move-result-object v5

    :goto_0
    move-object/from16 v18, v5

    const/4 v5, 0x2

    new-array v15, v5, [F

    fill-array-data v15, :array_0

    sget-object v20, Landroid/graphics/Shader$TileMode;->CLAMP:Landroid/graphics/Shader$TileMode;

    move-object v14, v2

    move-object/from16 v19, v15

    move v15, v9

    move/from16 v16, v4

    move/from16 v17, v3

    invoke-direct/range {v14 .. v20}, Landroid/graphics/RadialGradient;-><init>(FFF[I[FLandroid/graphics/Shader$TileMode;)V

    .line 634
    invoke-virtual {v1, v2}, Landroid/graphics/Paint;->setShader(Landroid/graphics/Shader;)Landroid/graphics/Shader;

    .line 637
    invoke-virtual {v6, v9, v4, v3, v1}, Landroid/graphics/Canvas;->drawCircle(FFFLandroid/graphics/Paint;)V

    .line 638
    invoke-virtual {v1, v0}, Landroid/graphics/Paint;->setShader(Landroid/graphics/Shader;)Landroid/graphics/Shader;

    .line 641
    new-instance v0, Landroid/graphics/Paint;

    invoke-direct {v0, v10}, Landroid/graphics/Paint;-><init>(I)V

    .line 642
    sget-object v1, Landroid/graphics/Paint$Style;->STROKE:Landroid/graphics/Paint$Style;

    invoke-virtual {v0, v1}, Landroid/graphics/Paint;->setStyle(Landroid/graphics/Paint$Style;)V

    const v14, 0x3ad1b717    # 0.0016f

    mul-float v1, v13, v14

    const/high16 v2, 0x3f800000    # 1.0f

    .line 643
    invoke-static {v2, v1}, Ljava/lang/Math;->max(FF)F

    move-result v1

    invoke-virtual {v0, v1}, Landroid/graphics/Paint;->setStrokeWidth(F)V

    if-eqz p4, :cond_1

    const v1, 0x14d9c48a

    goto :goto_1

    :cond_1
    const/high16 v1, 0x16000000

    .line 644
    :goto_1
    invoke-virtual {v0, v1}, Landroid/graphics/Paint;->setColor(I)V

    const/high16 v1, 0x40b00000    # 5.5f

    div-float v1, v13, v1

    .line 646
    new-instance v3, Landroid/graphics/Path;

    invoke-direct {v3}, Landroid/graphics/Path;-><init>()V

    move v4, v11

    :goto_2
    div-float v15, v12, v1

    float-to-int v15, v15

    add-int/2addr v15, v10

    const v16, 0x3dae147b    # 0.085f

    const/high16 v11, 0x40000000    # 2.0f

    if-ge v4, v15, :cond_6

    const/4 v15, 0x0

    :goto_3
    div-float v14, v13, v1

    float-to-int v14, v14

    add-int/2addr v14, v10

    if-ge v15, v14, :cond_5

    int-to-float v14, v15

    mul-float/2addr v14, v1

    .line 649
    rem-int/lit8 v18, v4, 0x2

    if-nez v18, :cond_2

    const/16 v18, 0x0

    goto :goto_4

    :cond_2
    div-float v18, v1, v11

    :goto_4
    add-float v14, v14, v18

    int-to-float v5, v4

    mul-float/2addr v5, v1

    .line 651
    invoke-virtual {v3}, Landroid/graphics/Path;->reset()V

    const/4 v2, 0x0

    :goto_5
    const/16 v11, 0x8

    if-ge v2, v11, :cond_4

    const-wide v19, 0x401921fb54442d18L    # 6.283185307179586

    int-to-double v10, v2

    mul-double v10, v10, v19

    const-wide/high16 v19, 0x4020000000000000L    # 8.0

    div-double v10, v10, v19

    const-wide v19, 0x3ff921fb54442d18L    # 1.5707963267948966

    sub-double v10, v10, v19

    const-wide v19, 0x3fd921fb54442d18L    # 0.39269908169872414

    add-double v19, v10, v19

    const v21, 0x3e4ccccd    # 0.2f

    mul-float v8, v1, v21

    move/from16 v21, v9

    mul-float v9, v1, v16

    if-nez v2, :cond_3

    float-to-double v7, v8

    .line 656
    invoke-static {v10, v11}, Ljava/lang/Math;->cos(D)D

    move-result-wide v22

    move/from16 v24, v12

    move/from16 v25, v13

    mul-double v12, v7, v22

    double-to-float v12, v12

    add-float/2addr v12, v14

    invoke-static {v10, v11}, Ljava/lang/Math;->sin(D)D

    move-result-wide v10

    mul-double/2addr v7, v10

    double-to-float v7, v7

    add-float/2addr v7, v5

    invoke-virtual {v3, v12, v7}, Landroid/graphics/Path;->moveTo(FF)V

    goto :goto_6

    :cond_3
    move/from16 v24, v12

    move/from16 v25, v13

    float-to-double v7, v8

    .line 657
    invoke-static {v10, v11}, Ljava/lang/Math;->cos(D)D

    move-result-wide v12

    mul-double/2addr v12, v7

    double-to-float v12, v12

    add-float/2addr v12, v14

    invoke-static {v10, v11}, Ljava/lang/Math;->sin(D)D

    move-result-wide v10

    mul-double/2addr v7, v10

    double-to-float v7, v7

    add-float/2addr v7, v5

    invoke-virtual {v3, v12, v7}, Landroid/graphics/Path;->lineTo(FF)V

    :goto_6
    float-to-double v7, v9

    .line 658
    invoke-static/range {v19 .. v20}, Ljava/lang/Math;->cos(D)D

    move-result-wide v9

    mul-double/2addr v9, v7

    double-to-float v9, v9

    add-float/2addr v9, v14

    invoke-static/range {v19 .. v20}, Ljava/lang/Math;->sin(D)D

    move-result-wide v10

    mul-double/2addr v7, v10

    double-to-float v7, v7

    add-float/2addr v7, v5

    invoke-virtual {v3, v9, v7}, Landroid/graphics/Path;->lineTo(FF)V

    add-int/lit8 v2, v2, 0x1

    move-object/from16 v7, p5

    move-object/from16 v8, p6

    move/from16 v9, v21

    move/from16 v12, v24

    move/from16 v13, v25

    const/4 v10, 0x1

    goto :goto_5

    :cond_4
    move/from16 v21, v9

    move/from16 v24, v12

    move/from16 v25, v13

    .line 660
    invoke-virtual {v3}, Landroid/graphics/Path;->close()V

    .line 661
    invoke-virtual {v6, v3, v0}, Landroid/graphics/Canvas;->drawPath(Landroid/graphics/Path;Landroid/graphics/Paint;)V

    add-int/lit8 v15, v15, 0x1

    move-object/from16 v7, p5

    move-object/from16 v8, p6

    const/high16 v2, 0x3f800000    # 1.0f

    const/4 v5, 0x2

    const/4 v10, 0x1

    const/high16 v11, 0x40000000    # 2.0f

    goto/16 :goto_3

    :cond_5
    move/from16 v21, v9

    move/from16 v24, v12

    move/from16 v25, v13

    add-int/lit8 v4, v4, 0x1

    move-object/from16 v7, p5

    move-object/from16 v8, p6

    const/high16 v2, 0x3f800000    # 1.0f

    const/4 v5, 0x2

    const/4 v10, 0x1

    const/4 v11, 0x0

    const v14, 0x3ad1b717    # 0.0016f

    goto/16 :goto_2

    :cond_6
    move/from16 v21, v9

    move/from16 v24, v12

    move/from16 v25, v13

    .line 666
    new-instance v0, Landroid/graphics/RectF;

    const v1, 0x3d23d70a    # 0.04f

    mul-float v5, v25, v1

    const v1, 0x3cd4fdf4    # 0.026f

    mul-float v4, v24, v1

    const v1, 0x3f75c28f    # 0.96f

    mul-float v1, v1, v25

    const v2, 0x3f795810    # 0.974f

    mul-float v2, v2, v24

    invoke-direct {v0, v5, v4, v1, v2}, Landroid/graphics/RectF;-><init>(FFFF)V

    .line 667
    new-instance v1, Landroid/graphics/Paint;

    const/4 v2, 0x1

    invoke-direct {v1, v2}, Landroid/graphics/Paint;-><init>(I)V

    .line 668
    sget-object v2, Landroid/graphics/Paint$Style;->STROKE:Landroid/graphics/Paint$Style;

    invoke-virtual {v1, v2}, Landroid/graphics/Paint;->setStyle(Landroid/graphics/Paint$Style;)V

    const v2, 0x3b656042    # 0.0035f

    mul-float v5, v25, v2

    const/high16 v2, 0x40000000    # 2.0f

    .line 669
    invoke-static {v2, v5}, Ljava/lang/Math;->max(FF)F

    move-result v3

    invoke-virtual {v1, v3}, Landroid/graphics/Paint;->setStrokeWidth(F)V

    const/4 v7, 0x3

    .line 670
    aget v2, p3, v7

    invoke-virtual {v1, v2}, Landroid/graphics/Paint;->setColor(I)V

    const/16 v2, 0xc8

    .line 671
    invoke-virtual {v1, v2}, Landroid/graphics/Paint;->setAlpha(I)V

    const v2, 0x3d3851ec    # 0.045f

    mul-float v5, v25, v2

    .line 673
    invoke-virtual {v6, v0, v5, v5, v1}, Landroid/graphics/Canvas;->drawRoundRect(Landroid/graphics/RectF;FFLandroid/graphics/Paint;)V

    const v2, 0x3a9d4952    # 0.0012f

    mul-float v2, v2, v25

    const/high16 v3, 0x3f800000    # 1.0f

    .line 674
    invoke-static {v3, v2}, Ljava/lang/Math;->max(FF)F

    move-result v2

    invoke-virtual {v1, v2}, Landroid/graphics/Paint;->setStrokeWidth(F)V

    const/16 v8, 0x6e

    .line 675
    invoke-virtual {v1, v8}, Landroid/graphics/Paint;->setAlpha(I)V

    .line 676
    new-instance v2, Landroid/graphics/RectF;

    iget v4, v0, Landroid/graphics/RectF;->left:F

    const v9, 0x3c656042    # 0.014f

    mul-float v9, v9, v25

    add-float/2addr v4, v9

    iget v10, v0, Landroid/graphics/RectF;->top:F

    add-float/2addr v10, v9

    iget v11, v0, Landroid/graphics/RectF;->right:F

    sub-float/2addr v11, v9

    iget v0, v0, Landroid/graphics/RectF;->bottom:F

    sub-float/2addr v0, v9

    invoke-direct {v2, v4, v10, v11, v0}, Landroid/graphics/RectF;-><init>(FFFF)V

    const v0, 0x3f4ccccd    # 0.8f

    mul-float/2addr v5, v0

    .line 677
    invoke-virtual {v6, v2, v5, v5, v1}, Landroid/graphics/Canvas;->drawRoundRect(Landroid/graphics/RectF;FFLandroid/graphics/Paint;)V

    .line 680
    new-instance v0, Landroid/graphics/Paint;

    const/4 v1, 0x1

    invoke-direct {v0, v1}, Landroid/graphics/Paint;-><init>(I)V

    .line 681
    sget-object v1, Landroid/graphics/Paint$Style;->STROKE:Landroid/graphics/Paint$Style;

    invoke-virtual {v0, v1}, Landroid/graphics/Paint;->setStyle(Landroid/graphics/Paint$Style;)V

    const v1, 0x3b102de0    # 0.0022f

    mul-float v5, v25, v1

    const/high16 v1, 0x3fc00000    # 1.5f

    .line 682
    invoke-static {v1, v5}, Ljava/lang/Math;->max(FF)F

    move-result v2

    invoke-virtual {v0, v2}, Landroid/graphics/Paint;->setStrokeWidth(F)V

    .line 683
    aget v2, p3, v7

    invoke-virtual {v0, v2}, Landroid/graphics/Paint;->setColor(I)V

    const/16 v2, 0xaa

    .line 684
    invoke-virtual {v0, v2}, Landroid/graphics/Paint;->setAlpha(I)V

    const v2, 0x3d99999a    # 0.075f

    mul-float v5, v25, v2

    const v2, 0x3d4ccccd    # 0.05f

    mul-float v2, v2, v25

    const/4 v4, 0x0

    :goto_7
    const/4 v9, 0x4

    if-ge v4, v9, :cond_b

    .line 687
    rem-int/lit8 v9, v4, 0x2

    if-nez v9, :cond_7

    move v10, v5

    goto :goto_8

    :cond_7
    sub-float v10, v25, v5

    :goto_8
    const/4 v11, 0x2

    if-ge v4, v11, :cond_8

    move v12, v5

    goto :goto_9

    :cond_8
    sub-float v12, v24, v5

    :goto_9
    const/high16 v13, -0x40800000    # -1.0f

    if-nez v9, :cond_9

    move v9, v3

    goto :goto_a

    :cond_9
    move v9, v13

    :goto_a
    if-ge v4, v11, :cond_a

    move v13, v3

    .line 691
    :cond_a
    new-instance v11, Landroid/graphics/Path;

    invoke-direct {v11}, Landroid/graphics/Path;-><init>()V

    mul-float/2addr v13, v2

    add-float v14, v12, v13

    .line 692
    invoke-virtual {v11, v10, v14}, Landroid/graphics/Path;->moveTo(FF)V

    mul-float/2addr v9, v2

    add-float v14, v10, v9

    .line 693
    invoke-virtual {v11, v10, v12, v14, v12}, Landroid/graphics/Path;->quadTo(FFFF)V

    .line 694
    invoke-virtual {v6, v11, v0}, Landroid/graphics/Canvas;->drawPath(Landroid/graphics/Path;Landroid/graphics/Paint;)V

    const v11, 0x3eae147b    # 0.34f

    mul-float/2addr v9, v11

    add-float/2addr v10, v9

    mul-float/2addr v13, v11

    add-float/2addr v12, v13

    const v9, 0x3b83126f    # 0.004f

    mul-float v9, v9, v25

    .line 695
    invoke-virtual {v6, v10, v12, v9, v0}, Landroid/graphics/Canvas;->drawCircle(FFFLandroid/graphics/Paint;)V

    add-int/lit8 v4, v4, 0x1

    goto :goto_7

    .line 699
    :cond_b
    new-instance v9, Landroid/graphics/Paint;

    const/4 v0, 0x1

    invoke-direct {v9, v0}, Landroid/graphics/Paint;-><init>(I)V

    .line 700
    sget-object v0, Landroid/graphics/Paint$Align;->CENTER:Landroid/graphics/Paint$Align;

    invoke-virtual {v9, v0}, Landroid/graphics/Paint;->setTextAlign(Landroid/graphics/Paint$Align;)V

    const/4 v0, 0x2

    .line 701
    aget v0, p3, v0

    invoke-virtual {v9, v0}, Landroid/graphics/Paint;->setColor(I)V

    const/16 v0, 0xeb

    .line 702
    invoke-virtual {v9, v0}, Landroid/graphics/Paint;->setAlpha(I)V

    const v0, 0x3ca3d70a    # 0.02f

    mul-float v4, v24, v0

    .line 703
    invoke-virtual {v9, v4}, Landroid/graphics/Paint;->setTextSize(F)V

    const v0, 0x3db43958    # 0.088f

    move-object/from16 v2, p5

    if-eqz v2, :cond_c

    .line 704
    invoke-virtual/range {p5 .. p5}, Ljava/lang/String;->length()I

    move-result v3

    if-lez v3, :cond_c

    mul-float v4, v24, v0

    move/from16 v10, v21

    .line 705
    invoke-virtual {v6, v2, v10, v4, v9}, Landroid/graphics/Canvas;->drawText(Ljava/lang/String;FFLandroid/graphics/Paint;)V

    goto :goto_b

    :cond_c
    move/from16 v10, v21

    .line 707
    :goto_b
    new-instance v11, Landroid/graphics/Paint;

    const/4 v2, 0x1

    invoke-direct {v11, v2}, Landroid/graphics/Paint;-><init>(I)V

    .line 708
    aget v2, p3, v7

    invoke-virtual {v11, v2}, Landroid/graphics/Paint;->setColor(I)V

    const/16 v2, 0x96

    .line 709
    invoke-virtual {v11, v2}, Landroid/graphics/Paint;->setAlpha(I)V

    const v2, 0x3aebedfa    # 0.0018f

    mul-float v5, v25, v2

    .line 710
    invoke-static {v1, v5}, Ljava/lang/Math;->max(FF)F

    move-result v1

    invoke-virtual {v11, v1}, Landroid/graphics/Paint;->setStrokeWidth(F)V

    mul-float v12, v25, v16

    const v1, 0x3cf5c28f    # 0.03f

    mul-float v13, v25, v1

    mul-float v4, v24, v0

    const v0, 0x3be56042    # 0.007f

    mul-float v0, v0, v24

    sub-float v14, v4, v0

    sub-float v3, v10, v13

    sub-float v1, v3, v12

    move-object/from16 v0, p0

    move v2, v14

    move v4, v14

    move-object v5, v11

    .line 713
    invoke-virtual/range {v0 .. v5}, Landroid/graphics/Canvas;->drawLine(FFFFLandroid/graphics/Paint;)V

    add-float v1, v10, v13

    add-float v3, v1, v12

    .line 714
    invoke-virtual/range {v0 .. v5}, Landroid/graphics/Canvas;->drawLine(FFFFLandroid/graphics/Paint;)V

    move-object/from16 v0, p6

    if-eqz v0, :cond_d

    .line 715
    invoke-virtual/range {p6 .. p6}, Ljava/lang/String;->length()I

    move-result v1

    if-lez v1, :cond_d

    const v1, 0x3c4ccccd    # 0.0125f

    mul-float v4, v24, v1

    .line 716
    invoke-virtual {v9, v4}, Landroid/graphics/Paint;->setTextSize(F)V

    const/16 v1, 0x8c

    .line 717
    invoke-virtual {v9, v1}, Landroid/graphics/Paint;->setAlpha(I)V

    .line 718
    new-instance v1, Ljava/lang/StringBuilder;

    const-string v2, "\u062a\u0644\u0627\u0648\u0629 "

    invoke-direct {v1, v2}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    invoke-virtual {v1, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    invoke-virtual {v1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    move-result-object v0

    const v1, 0x3f6e147b    # 0.93f

    mul-float v4, v24, v1

    invoke-virtual {v6, v0, v10, v4, v9}, Landroid/graphics/Canvas;->drawText(Ljava/lang/String;FFLandroid/graphics/Paint;)V

    :cond_d
    const v0, 0x3c3c6a7f    # 0.0115f

    mul-float v4, v24, v0

    .line 720
    invoke-virtual {v9, v4}, Landroid/graphics/Paint;->setTextSize(F)V

    .line 721
    invoke-virtual {v9, v8}, Landroid/graphics/Paint;->setAlpha(I)V

    const v0, 0x3f747ae1    # 0.955f

    mul-float v4, v24, v0

    const-string v0, "Sakinah"

    .line 722
    invoke-virtual {v6, v0, v10, v4, v9}, Landroid/graphics/Canvas;->drawText(Ljava/lang/String;FFLandroid/graphics/Paint;)V

    .line 725
    new-instance v0, Landroid/graphics/Paint;

    const/4 v1, 0x1

    invoke-direct {v0, v1}, Landroid/graphics/Paint;-><init>(I)V

    .line 726
    aget v1, p3, v7

    invoke-virtual {v0, v1}, Landroid/graphics/Paint;->setColor(I)V

    const/16 v1, 0x3c

    .line 727
    invoke-virtual {v0, v1}, Landroid/graphics/Paint;->setAlpha(I)V

    const v1, 0x3f67ae14    # 0.905f

    mul-float v4, v24, v1

    .line 729
    new-instance v1, Landroid/graphics/RectF;

    const v2, 0x3de147ae    # 0.11f

    mul-float v5, v25, v2

    const v2, 0x3f63d70a    # 0.89f

    mul-float v2, v2, v25

    const v3, 0x3ad1b717    # 0.0016f

    mul-float v3, v3, v24

    const/high16 v7, 0x40000000    # 2.0f

    invoke-static {v7, v3}, Ljava/lang/Math;->max(FF)F

    move-result v3

    add-float/2addr v3, v4

    invoke-direct {v1, v5, v4, v2, v3}, Landroid/graphics/RectF;-><init>(FFFF)V

    const v2, 0x3a83126f    # 0.001f

    mul-float v4, v24, v2

    invoke-virtual {v6, v1, v4, v4, v0}, Landroid/graphics/Canvas;->drawRoundRect(Landroid/graphics/RectF;FFLandroid/graphics/Paint;)V

    return-void

    nop

    :array_0
    .array-data 4
        0x0
        0x3f800000    # 1.0f
    .end array-data
.end method

.method private static durationMs(Ljava/io/File;)J
    .locals 3

    .line 286
    new-instance v0, Landroid/media/MediaMetadataRetriever;

    invoke-direct {v0}, Landroid/media/MediaMetadataRetriever;-><init>()V

    const-wide/16 v1, 0x0

    .line 289
    :try_start_0
    invoke-virtual {p0}, Ljava/io/File;->getAbsolutePath()Ljava/lang/String;

    move-result-object p0

    invoke-virtual {v0, p0}, Landroid/media/MediaMetadataRetriever;->setDataSource(Ljava/lang/String;)V

    const/16 p0, 0x9

    .line 290
    invoke-virtual {v0, p0}, Landroid/media/MediaMetadataRetriever;->extractMetadata(I)Ljava/lang/String;

    move-result-object p0

    if-eqz p0, :cond_0

    .line 291
    invoke-static {p0}, Ljava/lang/Long;->parseLong(Ljava/lang/String;)J

    move-result-wide v1
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 294
    :catch_0
    :cond_0
    :try_start_1
    invoke-virtual {v0}, Landroid/media/MediaMetadataRetriever;->release()V
    :try_end_1
    .catch Ljava/lang/Exception; {:try_start_1 .. :try_end_1} :catch_1

    :catch_1
    return-wide v1
.end method

.method private static encodeAac([SLjava/util/ArrayList;Ljava/util/ArrayList;[Landroid/media/MediaFormat;)V
    .locals 24
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "([S",
            "Ljava/util/ArrayList<",
            "[B>;",
            "Ljava/util/ArrayList<",
            "Landroid/media/MediaCodec$BufferInfo;",
            ">;[",
            "Landroid/media/MediaFormat;",
            ")V"
        }
    .end annotation

    .annotation system Ldalvik/annotation/Throws;
        value = {
            Ljava/lang/Exception;
        }
    .end annotation

    move-object/from16 v0, p0

    const-string v1, "audio/mp4a-latm"

    const v2, 0xac44

    const/4 v3, 0x2

    .line 398
    invoke-static {v1, v2, v3}, Landroid/media/MediaFormat;->createAudioFormat(Ljava/lang/String;II)Landroid/media/MediaFormat;

    move-result-object v2

    const-string v4, "aac-profile"

    .line 399
    invoke-virtual {v2, v4, v3}, Landroid/media/MediaFormat;->setInteger(Ljava/lang/String;I)V

    const-string v4, "bitrate"

    const v5, 0x1f400

    .line 400
    invoke-virtual {v2, v4, v5}, Landroid/media/MediaFormat;->setInteger(Ljava/lang/String;I)V

    const-string v4, "max-input-size"

    const/high16 v5, 0x10000

    .line 401
    invoke-virtual {v2, v4, v5}, Landroid/media/MediaFormat;->setInteger(Ljava/lang/String;I)V

    .line 402
    invoke-static {v1}, Landroid/media/MediaCodec;->createEncoderByType(Ljava/lang/String;)Landroid/media/MediaCodec;

    move-result-object v1

    const/4 v4, 0x0

    const/4 v5, 0x1

    .line 403
    invoke-virtual {v1, v2, v4, v4, v5}, Landroid/media/MediaCodec;->configure(Landroid/media/MediaFormat;Landroid/view/Surface;Landroid/media/MediaCrypto;I)V

    .line 404
    invoke-virtual {v1}, Landroid/media/MediaCodec;->start()V

    .line 407
    array-length v2, v0

    mul-int/2addr v2, v3

    new-array v3, v2, [B

    const/4 v4, 0x0

    move v6, v4

    .line 408
    :goto_0
    array-length v7, v0

    if-ge v6, v7, :cond_0

    mul-int/lit8 v7, v6, 0x2

    .line 409
    aget-short v8, v0, v6

    and-int/lit16 v9, v8, 0xff

    int-to-byte v9, v9

    aput-byte v9, v3, v7

    add-int/2addr v7, v5

    shr-int/lit8 v8, v8, 0x8

    and-int/lit16 v8, v8, 0xff

    int-to-byte v8, v8

    .line 410
    aput-byte v8, v3, v7

    add-int/lit8 v6, v6, 0x1

    goto :goto_0

    .line 416
    :cond_0
    new-instance v0, Landroid/media/MediaCodec$BufferInfo;

    invoke-direct {v0}, Landroid/media/MediaCodec$BufferInfo;-><init>()V

    move v6, v4

    move v13, v6

    move v14, v13

    move v15, v14

    :goto_1
    if-nez v13, :cond_8

    add-int/lit8 v16, v6, 0x1

    const v7, 0x61a80

    if-ge v6, v7, :cond_8

    const-wide/16 v10, 0x2710

    const/4 v12, 0x4

    if-nez v14, :cond_3

    .line 419
    invoke-virtual {v1, v10, v11}, Landroid/media/MediaCodec;->dequeueInputBuffer(J)I

    move-result v7

    if-ltz v7, :cond_3

    .line 421
    invoke-virtual {v1, v7}, Landroid/media/MediaCodec;->getInputBuffer(I)Ljava/nio/ByteBuffer;

    move-result-object v6

    if-eqz v6, :cond_3

    .line 423
    invoke-virtual {v6}, Ljava/nio/ByteBuffer;->clear()Ljava/nio/Buffer;

    move-result-object v8

    check-cast v8, Ljava/nio/ByteBuffer;

    sub-int v8, v2, v15

    const/16 v9, 0x4000

    .line 424
    invoke-static {v9, v8}, Ljava/lang/Math;->min(II)I

    move-result v9

    if-lez v9, :cond_1

    .line 425
    invoke-virtual {v6, v3, v15, v9}, Ljava/nio/ByteBuffer;->put([BII)Ljava/nio/ByteBuffer;

    :cond_1
    int-to-long v5, v15

    int-to-long v10, v12

    .line 426
    div-long/2addr v5, v10

    const-wide/32 v10, 0xf4240

    mul-long/2addr v5, v10

    const-wide/32 v10, 0xac44

    div-long v10, v5, v10

    if-gtz v9, :cond_2

    const/4 v8, 0x0

    const/4 v9, 0x0

    const/4 v5, 0x4

    move-object v6, v1

    move/from16 v17, v12

    move v12, v5

    .line 428
    invoke-virtual/range {v6 .. v12}, Landroid/media/MediaCodec;->queueInputBuffer(IIIJI)V

    const-wide/16 v5, 0x2710

    const/4 v14, 0x1

    goto :goto_3

    :cond_2
    move/from16 v17, v12

    const/4 v8, 0x0

    const/4 v12, 0x0

    move-object v6, v1

    move v5, v9

    .line 431
    invoke-virtual/range {v6 .. v12}, Landroid/media/MediaCodec;->queueInputBuffer(IIIJI)V

    add-int/2addr v15, v5

    goto :goto_2

    :cond_3
    move/from16 v17, v12

    :goto_2
    const-wide/16 v5, 0x2710

    .line 437
    :goto_3
    invoke-virtual {v1, v0, v5, v6}, Landroid/media/MediaCodec;->dequeueOutputBuffer(Landroid/media/MediaCodec$BufferInfo;J)I

    move-result v5

    const/4 v6, -0x2

    if-ne v5, v6, :cond_4

    .line 439
    invoke-virtual {v1}, Landroid/media/MediaCodec;->getOutputFormat()Landroid/media/MediaFormat;

    move-result-object v5

    aput-object v5, p3, v4

    goto :goto_5

    :cond_4
    if-ltz v5, :cond_6

    .line 441
    invoke-virtual {v1, v5}, Landroid/media/MediaCodec;->getOutputBuffer(I)Ljava/nio/ByteBuffer;

    move-result-object v6

    if-eqz v6, :cond_5

    .line 442
    iget v7, v0, Landroid/media/MediaCodec$BufferInfo;->size:I

    if-lez v7, :cond_5

    .line 443
    iget v7, v0, Landroid/media/MediaCodec$BufferInfo;->offset:I

    invoke-virtual {v6, v7}, Ljava/nio/ByteBuffer;->position(I)Ljava/nio/Buffer;

    move-result-object v7

    check-cast v7, Ljava/nio/ByteBuffer;

    .line 444
    iget v7, v0, Landroid/media/MediaCodec$BufferInfo;->offset:I

    iget v8, v0, Landroid/media/MediaCodec$BufferInfo;->size:I

    add-int/2addr v7, v8

    invoke-virtual {v6, v7}, Ljava/nio/ByteBuffer;->limit(I)Ljava/nio/Buffer;

    move-result-object v7

    check-cast v7, Ljava/nio/ByteBuffer;

    .line 445
    iget v7, v0, Landroid/media/MediaCodec$BufferInfo;->size:I

    new-array v8, v7, [B

    .line 446
    invoke-virtual {v6, v8}, Ljava/nio/ByteBuffer;->get([B)Ljava/nio/ByteBuffer;

    .line 447
    new-instance v6, Landroid/media/MediaCodec$BufferInfo;

    invoke-direct {v6}, Landroid/media/MediaCodec$BufferInfo;-><init>()V

    const/16 v19, 0x0

    .line 448
    iget-wide v9, v0, Landroid/media/MediaCodec$BufferInfo;->presentationTimeUs:J

    iget v11, v0, Landroid/media/MediaCodec$BufferInfo;->flags:I

    move-object/from16 v18, v6

    move/from16 v20, v7

    move-wide/from16 v21, v9

    move/from16 v23, v11

    invoke-virtual/range {v18 .. v23}, Landroid/media/MediaCodec$BufferInfo;->set(IIJI)V

    move-object/from16 v7, p1

    .line 449
    invoke-virtual {v7, v8}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    move-object/from16 v8, p2

    .line 450
    invoke-virtual {v8, v6}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    goto :goto_4

    :cond_5
    move-object/from16 v7, p1

    move-object/from16 v8, p2

    .line 452
    :goto_4
    iget v6, v0, Landroid/media/MediaCodec$BufferInfo;->flags:I

    .line 453
    invoke-virtual {v1, v5, v4}, Landroid/media/MediaCodec;->releaseOutputBuffer(IZ)V

    and-int/lit8 v5, v6, 0x4

    if-eqz v5, :cond_7

    const/4 v13, 0x1

    goto :goto_6

    :cond_6
    :goto_5
    move-object/from16 v7, p1

    move-object/from16 v8, p2

    :cond_7
    :goto_6
    move/from16 v6, v16

    const/4 v5, 0x1

    goto/16 :goto_1

    .line 457
    :cond_8
    :try_start_0
    invoke-virtual {v1}, Landroid/media/MediaCodec;->stop()V
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 458
    :catch_0
    :try_start_1
    invoke-virtual {v1}, Landroid/media/MediaCodec;->release()V
    :try_end_1
    .catch Ljava/lang/Exception; {:try_start_1 .. :try_end_1} :catch_1

    :catch_1
    return-void
.end method

.method private static encodeVideo(Landroid/app/Activity;Lapp/youssef/adhkar/AyahVideo$Plan;IIZLjava/lang/String;Ljava/lang/String;Ljava/util/ArrayList;Ljava/util/ArrayList;Landroid/media/MediaFormat;Ljava/io/File;)V
    .locals 41
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Landroid/app/Activity;",
            "Lapp/youssef/adhkar/AyahVideo$Plan;",
            "IIZ",
            "Ljava/lang/String;",
            "Ljava/lang/String;",
            "Ljava/util/ArrayList<",
            "[B>;",
            "Ljava/util/ArrayList<",
            "Landroid/media/MediaCodec$BufferInfo;",
            ">;",
            "Landroid/media/MediaFormat;",
            "Ljava/io/File;",
            ")V"
        }
    .end annotation

    .annotation system Ldalvik/annotation/Throws;
        value = {
            Ljava/lang/Exception;
        }
    .end annotation

    move-object/from16 v0, p1

    move/from16 v14, p2

    move/from16 v15, p3

    const/4 v12, 0x0

    .line 468
    :try_start_0
    invoke-virtual/range {p0 .. p0}, Landroid/app/Activity;->getAssets()Landroid/content/res/AssetManager;

    move-result-object v1

    const-string v2, "fonts/NotoNaskh.ttf"

    invoke-static {v1, v2}, Landroid/graphics/Typeface;->createFromAsset(Landroid/content/res/AssetManager;Ljava/lang/String;)Landroid/graphics/Typeface;

    move-result-object v1
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    goto :goto_0

    :catch_0
    const-string v1, "serif"

    .line 469
    invoke-static {v1, v12}, Landroid/graphics/Typeface;->create(Ljava/lang/String;I)Landroid/graphics/Typeface;

    move-result-object v1

    :goto_0
    move-object v13, v1

    if-eqz p4, :cond_0

    const v1, -0x365dd9

    const v2, -0x60394a

    const v3, -0xf4d1db

    const v4, -0xf9e3e9

    const v5, -0xc152b

    .line 472
    filled-new-array {v3, v4, v5, v1, v2}, [I

    move-result-object v1

    goto :goto_1

    :cond_0
    const v1, -0x5779d4

    const v2, -0xa4909b

    const v3, -0x80e1d

    const v4, -0x121d34

    const v5, -0xe4c5cf

    .line 473
    filled-new-array {v3, v4, v5, v1, v2}, [I

    move-result-object v1

    :goto_1
    move-object/from16 v16, v1

    .line 476
    iget v1, v0, Lapp/youssef/adhkar/AyahVideo$Plan;->n:I

    new-array v11, v1, [Landroid/text/Layout;

    int-to-float v1, v14

    const v2, 0x3f4ccccd    # 0.8f

    mul-float/2addr v1, v2

    float-to-int v8, v1

    int-to-float v9, v15

    const v1, 0x3f0a3d71    # 0.54f

    mul-float/2addr v1, v9

    float-to-int v10, v1

    move v7, v12

    .line 479
    :goto_2
    iget v1, v0, Lapp/youssef/adhkar/AyahVideo$Plan;->n:I

    const/4 v6, 0x2

    if-ge v7, v1, :cond_1

    iget-object v1, v0, Lapp/youssef/adhkar/AyahVideo$Plan;->text:[Ljava/lang/String;

    aget-object v1, v1, v7

    aget v5, v16, v6

    move-object v2, v13

    move v3, v8

    move v4, v10

    move/from16 v6, p2

    move/from16 v17, v7

    move/from16 v7, p3

    invoke-static/range {v1 .. v7}, Lapp/youssef/adhkar/AyahVideo;->buildLayout(Ljava/lang/String;Landroid/graphics/Typeface;IIIII)Landroid/text/Layout;

    move-result-object v1

    aput-object v1, v11, v17

    add-int/lit8 v7, v17, 0x1

    goto :goto_2

    .line 480
    :cond_1
    iget v1, v0, Lapp/youssef/adhkar/AyahVideo$Plan;->n:I

    new-array v10, v1, [[[F

    move v1, v12

    .line 481
    :goto_3
    iget v2, v0, Lapp/youssef/adhkar/AyahVideo$Plan;->n:I

    if-ge v1, v2, :cond_6

    .line 482
    iget-object v2, v0, Lapp/youssef/adhkar/AyahVideo$Plan;->wcs:[[I

    if-eqz v2, :cond_3

    iget-object v2, v0, Lapp/youssef/adhkar/AyahVideo$Plan;->wcs:[[I

    aget-object v2, v2, v1

    if-nez v2, :cond_2

    goto :goto_4

    :cond_2
    iget-object v2, v0, Lapp/youssef/adhkar/AyahVideo$Plan;->wcs:[[I

    aget-object v2, v2, v1

    array-length v2, v2

    goto :goto_5

    :cond_3
    :goto_4
    move v2, v12

    .line 483
    :goto_5
    new-array v3, v2, [[F

    aput-object v3, v10, v1

    move v3, v12

    :goto_6
    if-ge v3, v2, :cond_5

    .line 485
    iget-object v4, v0, Lapp/youssef/adhkar/AyahVideo$Plan;->wt0:[[J

    aget-object v4, v4, v1

    aget-wide v7, v4, v3

    const-wide/16 v4, 0x0

    cmp-long v4, v7, v4

    if-gez v4, :cond_4

    goto :goto_7

    .line 486
    :cond_4
    aget-object v4, v10, v1

    aget-object v5, v11, v1

    iget-object v7, v0, Lapp/youssef/adhkar/AyahVideo$Plan;->wcs:[[I

    aget-object v7, v7, v1

    aget v7, v7, v3

    iget-object v8, v0, Lapp/youssef/adhkar/AyahVideo$Plan;->wce:[[I

    aget-object v8, v8, v1

    aget v8, v8, v3

    invoke-static {v5, v7, v8}, Lapp/youssef/adhkar/AyahVideo;->rectOf(Landroid/text/Layout;II)[F

    move-result-object v5

    aput-object v5, v4, v3

    :goto_7
    add-int/lit8 v3, v3, 0x1

    goto :goto_6

    :cond_5
    add-int/lit8 v1, v1, 0x1

    goto :goto_3

    .line 490
    :cond_6
    sget-object v1, Landroid/graphics/Bitmap$Config;->ARGB_8888:Landroid/graphics/Bitmap$Config;

    invoke-static {v14, v15, v1}, Landroid/graphics/Bitmap;->createBitmap(IILandroid/graphics/Bitmap$Config;)Landroid/graphics/Bitmap;

    move-result-object v8

    .line 491
    new-instance v1, Landroid/graphics/Canvas;

    invoke-direct {v1, v8}, Landroid/graphics/Canvas;-><init>(Landroid/graphics/Bitmap;)V

    move/from16 v2, p2

    move/from16 v3, p3

    move-object/from16 v4, v16

    move/from16 v5, p4

    move v7, v6

    move-object/from16 v6, p6

    move v12, v7

    move-object/from16 v7, p5

    invoke-static/range {v1 .. v7}, Lapp/youssef/adhkar/AyahVideo;->drawStatic(Landroid/graphics/Canvas;II[IZLjava/lang/String;Ljava/lang/String;)V

    .line 493
    sget-object v1, Landroid/graphics/Bitmap$Config;->ARGB_8888:Landroid/graphics/Bitmap$Config;

    invoke-static {v14, v15, v1}, Landroid/graphics/Bitmap;->createBitmap(IILandroid/graphics/Bitmap$Config;)Landroid/graphics/Bitmap;

    move-result-object v7

    .line 494
    new-instance v6, Landroid/graphics/Canvas;

    invoke-direct {v6, v7}, Landroid/graphics/Canvas;-><init>(Landroid/graphics/Bitmap;)V

    .line 495
    new-instance v5, Landroid/graphics/Paint;

    const/4 v4, 0x1

    invoke-direct {v5, v4}, Landroid/graphics/Paint;-><init>(I)V

    .line 496
    new-instance v3, Landroid/text/TextPaint;

    invoke-direct {v3, v4}, Landroid/text/TextPaint;-><init>(I)V

    .line 497
    invoke-virtual {v3, v13}, Landroid/text/TextPaint;->setTypeface(Landroid/graphics/Typeface;)Landroid/graphics/Typeface;

    const v1, 0x3cd4fdf4    # 0.026f

    mul-float/2addr v9, v1

    const/high16 v1, 0x41d00000    # 26.0f

    .line 498
    invoke-static {v1, v9}, Ljava/lang/Math;->max(FF)F

    move-result v1

    invoke-virtual {v3, v1}, Landroid/text/TextPaint;->setTextSize(F)V

    .line 499
    sget-object v1, Landroid/graphics/Paint$Align;->CENTER:Landroid/graphics/Paint$Align;

    invoke-virtual {v3, v1}, Landroid/text/TextPaint;->setTextAlign(Landroid/graphics/Paint$Align;)V

    .line 501
    iget-wide v1, v0, Lapp/youssef/adhkar/AyahVideo$Plan;->total:J

    invoke-static {v1, v2}, Lapp/youssef/adhkar/AnimMath;->frameCount(J)I

    move-result v9

    const-string v1, "video/avc"

    .line 502
    invoke-static {v1, v14, v15}, Landroid/media/MediaFormat;->createVideoFormat(Ljava/lang/String;II)Landroid/media/MediaFormat;

    move-result-object v2

    const-string v4, "color-format"

    const v12, 0x7f420888

    .line 503
    invoke-virtual {v2, v4, v12}, Landroid/media/MediaFormat;->setInteger(Ljava/lang/String;I)V

    const/16 v4, 0x3e8

    if-lt v14, v4, :cond_7

    const v4, 0x4c4b40

    goto :goto_8

    :cond_7
    const v4, 0x2dc6c0

    :goto_8
    const-string v12, "bitrate"

    .line 504
    invoke-virtual {v2, v12, v4}, Landroid/media/MediaFormat;->setInteger(Ljava/lang/String;I)V

    const-string v4, "frame-rate"

    const/16 v12, 0x3c

    .line 505
    invoke-virtual {v2, v4, v12}, Landroid/media/MediaFormat;->setInteger(Ljava/lang/String;I)V

    const-string v4, "i-frame-interval"

    const/4 v12, 0x2

    .line 506
    invoke-virtual {v2, v4, v12}, Landroid/media/MediaFormat;->setInteger(Ljava/lang/String;I)V

    .line 507
    invoke-static {v1}, Landroid/media/MediaCodec;->createEncoderByType(Ljava/lang/String;)Landroid/media/MediaCodec;

    move-result-object v12

    const/4 v1, 0x0

    const/4 v4, 0x1

    .line 508
    invoke-virtual {v12, v2, v1, v1, v4}, Landroid/media/MediaCodec;->configure(Landroid/media/MediaFormat;Landroid/view/Surface;Landroid/media/MediaCrypto;I)V

    .line 509
    invoke-virtual {v12}, Landroid/media/MediaCodec;->start()V

    .line 511
    new-instance v2, Landroid/media/MediaMuxer;

    invoke-virtual/range {p10 .. p10}, Ljava/io/File;->getAbsolutePath()Ljava/lang/String;

    move-result-object v1

    const/4 v0, 0x0

    invoke-direct {v2, v1, v0}, Landroid/media/MediaMuxer;-><init>(Ljava/lang/String;I)V

    .line 515
    new-instance v1, Landroid/media/MediaCodec$BufferInfo;

    invoke-direct {v1}, Landroid/media/MediaCodec$BufferInfo;-><init>()V

    mul-int v0, v14, v15

    .line 516
    new-array v0, v0, [I

    const/16 v18, -0x1

    move/from16 v26, v18

    const/4 v4, 0x0

    const/4 v14, 0x0

    const/16 v25, 0x0

    const/16 v27, 0x0

    const/16 v28, 0x0

    const/16 v29, 0x0

    :goto_9
    if-nez v27, :cond_15

    add-int/lit8 v30, v4, 0x1

    move-object/from16 p5, v1

    const v1, 0x30d40

    if-ge v4, v1, :cond_15

    move-object/from16 v19, v10

    move-object/from16 v18, v11

    const-wide/16 v10, 0x4e20

    if-nez v28, :cond_c

    .line 523
    :try_start_1
    invoke-virtual {v12, v10, v11}, Landroid/media/MediaCodec;->dequeueInputBuffer(J)I

    move-result v4

    if-ltz v4, :cond_c

    const-wide/16 v20, 0x3e8

    if-ge v14, v9, :cond_b

    .line 526
    invoke-static {v14}, Lapp/youssef/adhkar/AnimMath;->frameTimeMs(I)J

    move-result-wide v22
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_1

    move/from16 v24, v14

    move-object/from16 v14, p5

    move-object v1, v6

    move-object/from16 v31, v2

    move-object v2, v8

    move-object/from16 v32, v3

    move/from16 v3, p2

    move-object/from16 p5, v14

    const/16 v33, 0x1

    move v14, v4

    move/from16 v4, p3

    move-object/from16 v34, v5

    move-object/from16 v5, p1

    move-object/from16 v35, v6

    move-object/from16 v6, v18

    move-object/from16 v36, v7

    move-object/from16 v7, v19

    move-object/from16 v37, v8

    move-object v8, v13

    move/from16 v38, v9

    move-object/from16 v9, v16

    move-object/from16 v39, v19

    move-object/from16 v10, v34

    move-object/from16 v40, v18

    move-object/from16 v11, v32

    move-object v15, v12

    move-object/from16 v17, v13

    move-wide/from16 v12, v22

    .line 527
    :try_start_2
    invoke-static/range {v1 .. v13}, Lapp/youssef/adhkar/AyahVideo;->drawFrame(Landroid/graphics/Canvas;Landroid/graphics/Bitmap;IILapp/youssef/adhkar/AyahVideo$Plan;[Landroid/text/Layout;[[[FLandroid/graphics/Typeface;[ILandroid/graphics/Paint;Landroid/text/TextPaint;J)V

    const/4 v3, 0x0

    const/4 v5, 0x0

    const/4 v6, 0x0

    move-object/from16 v1, v36

    move-object v2, v0

    move/from16 v4, p2

    move/from16 v7, p2

    move/from16 v8, p3

    .line 528
    invoke-virtual/range {v1 .. v8}, Landroid/graphics/Bitmap;->getPixels([IIIIIII)V

    .line 529
    invoke-virtual {v15, v14}, Landroid/media/MediaCodec;->getInputImage(I)Landroid/media/Image;

    move-result-object v1
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_0

    if-eqz v1, :cond_8

    move/from16 v2, p2

    move/from16 v3, p3

    move-object v4, v15

    move/from16 v5, v24

    .line 530
    :try_start_3
    invoke-static {v1, v0, v2, v3}, Lapp/youssef/adhkar/AyahVideo;->fillYuv(Landroid/media/Image;[III)V
    :try_end_3
    .catchall {:try_start_3 .. :try_end_3} :catchall_4

    goto :goto_a

    :cond_8
    move/from16 v2, p2

    move/from16 v3, p3

    move-object v4, v15

    move/from16 v5, v24

    .line 533
    :goto_a
    :try_start_4
    invoke-virtual {v4, v14}, Landroid/media/MediaCodec;->getInputBuffer(I)Ljava/nio/ByteBuffer;

    move-result-object v1

    if-eqz v1, :cond_9

    .line 534
    invoke-virtual {v1}, Ljava/nio/ByteBuffer;->capacity()I

    move-result v1
    :try_end_4
    .catch Ljava/lang/Exception; {:try_start_4 .. :try_end_4} :catch_1
    .catchall {:try_start_4 .. :try_end_4} :catchall_4

    move v12, v1

    goto :goto_b

    :catch_1
    :cond_9
    const/4 v12, 0x0

    :goto_b
    const/4 v1, 0x0

    mul-long v22, v22, v20

    const/16 v24, 0x0

    move-object/from16 v18, v4

    move/from16 v19, v14

    move/from16 v20, v1

    move/from16 v21, v12

    .line 536
    :try_start_5
    invoke-virtual/range {v18 .. v24}, Landroid/media/MediaCodec;->queueInputBuffer(IIIJI)V

    add-int/lit8 v14, v5, 0x1

    .line 538
    rem-int/lit8 v1, v14, 0xc

    if-nez v1, :cond_a

    const-wide v5, 0x3fe199999999999aL    # 0.55

    int-to-double v7, v14

    mul-double/2addr v7, v5

    move/from16 v1, v38

    int-to-double v5, v1

    div-double/2addr v7, v5

    const-wide v5, 0x3fd999999999999aL    # 0.4

    add-double/2addr v7, v5

    move-object/from16 v6, p0

    invoke-static {v6, v7, v8}, Lapp/youssef/adhkar/AyahVideo;->progress(Landroid/app/Activity;D)V

    goto :goto_c

    :cond_a
    move-object/from16 v6, p0

    move/from16 v1, v38

    :goto_c
    move-object/from16 v9, p1

    move-object/from16 v5, p5

    const-wide/16 v7, 0x4e20

    goto/16 :goto_e

    :catchall_0
    move-exception v0

    move-object v4, v15

    goto/16 :goto_14

    :cond_b
    move-object/from16 v31, v2

    move-object/from16 v32, v3

    move-object/from16 v34, v5

    move-object/from16 v35, v6

    move-object/from16 v36, v7

    move-object/from16 v37, v8

    move v1, v9

    move-object/from16 v17, v13

    move v5, v14

    move v3, v15

    move-object/from16 v40, v18

    move-object/from16 v39, v19

    const/16 v33, 0x1

    move-object/from16 v6, p0

    move/from16 v2, p2

    move v14, v4

    move-object v4, v12

    const/4 v7, 0x0

    const/4 v8, 0x0

    move-object/from16 v9, p1

    .line 540
    iget-wide v10, v9, Lapp/youssef/adhkar/AyahVideo$Plan;->total:J

    mul-long v22, v10, v20

    const/16 v24, 0x4

    move-object/from16 v18, v4

    move/from16 v19, v14

    move/from16 v20, v7

    move/from16 v21, v8

    invoke-virtual/range {v18 .. v24}, Landroid/media/MediaCodec;->queueInputBuffer(IIIJI)V

    move v14, v5

    move/from16 v28, v33

    goto :goto_d

    :catchall_1
    move-exception v0

    move-object/from16 v36, v7

    move-object/from16 v37, v8

    move-object v4, v12

    move-object v10, v2

    goto/16 :goto_15

    :cond_c
    move-object/from16 v31, v2

    move-object/from16 v32, v3

    move-object/from16 v34, v5

    move-object/from16 v35, v6

    move-object/from16 v36, v7

    move-object/from16 v37, v8

    move v1, v9

    move-object v4, v12

    move-object/from16 v17, v13

    move v5, v14

    move v3, v15

    move-object/from16 v40, v18

    move-object/from16 v39, v19

    const/16 v33, 0x1

    move-object/from16 v6, p0

    move-object/from16 v9, p1

    move/from16 v2, p2

    move v14, v5

    :goto_d
    const-wide/16 v7, 0x4e20

    move-object/from16 v5, p5

    .line 546
    :goto_e
    invoke-virtual {v4, v5, v7, v8}, Landroid/media/MediaCodec;->dequeueOutputBuffer(Landroid/media/MediaCodec$BufferInfo;J)I

    move-result v7

    const/4 v8, -0x2

    if-ne v7, v8, :cond_d

    .line 548
    invoke-virtual {v4}, Landroid/media/MediaCodec;->getOutputFormat()Landroid/media/MediaFormat;

    move-result-object v7
    :try_end_5
    .catchall {:try_start_5 .. :try_end_5} :catchall_4

    move-object/from16 v15, p7

    move-object/from16 v11, p9

    move-object/from16 v19, v0

    move/from16 v38, v1

    move-object/from16 v25, v7

    goto/16 :goto_12

    :cond_d
    if-ltz v7, :cond_12

    if-nez v29, :cond_10

    move-object/from16 v8, v25

    if-eqz v8, :cond_f

    move-object/from16 v10, v31

    .line 551
    :try_start_6
    invoke-virtual {v10, v8}, Landroid/media/MediaMuxer;->addTrack(Landroid/media/MediaFormat;)I

    move-result v26

    move-object/from16 v11, p9

    .line 552
    invoke-virtual {v10, v11}, Landroid/media/MediaMuxer;->addTrack(Landroid/media/MediaFormat;)I

    move-result v12

    .line 553
    invoke-virtual {v10}, Landroid/media/MediaMuxer;->start()V
    :try_end_6
    .catchall {:try_start_6 .. :try_end_6} :catchall_3

    const/4 v13, 0x0

    .line 555
    :goto_f
    :try_start_7
    invoke-virtual/range {p7 .. p7}, Ljava/util/ArrayList;->size()I

    move-result v15

    if-ge v13, v15, :cond_e

    move-object/from16 v15, p7

    .line 556
    invoke-virtual {v15, v13}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    move-result-object v18

    check-cast v18, [B

    move-object/from16 v19, v0

    invoke-static/range {v18 .. v18}, Ljava/nio/ByteBuffer;->wrap([B)Ljava/nio/ByteBuffer;

    move-result-object v0

    move/from16 v38, v1

    move-object/from16 v1, p8

    invoke-virtual {v1, v13}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    move-result-object v18

    move-object/from16 v1, v18

    check-cast v1, Landroid/media/MediaCodec$BufferInfo;

    invoke-virtual {v10, v12, v0, v1}, Landroid/media/MediaMuxer;->writeSampleData(ILjava/nio/ByteBuffer;Landroid/media/MediaCodec$BufferInfo;)V
    :try_end_7
    .catchall {:try_start_7 .. :try_end_7} :catchall_2

    add-int/lit8 v13, v13, 0x1

    move-object/from16 v0, v19

    move/from16 v1, v38

    goto :goto_f

    :cond_e
    move-object/from16 v15, p7

    move-object/from16 v19, v0

    move/from16 v38, v1

    move/from16 v0, v26

    move/from16 v29, v33

    goto :goto_11

    :catchall_2
    move-exception v0

    move/from16 v29, v33

    goto/16 :goto_15

    :cond_f
    move-object/from16 v15, p7

    move-object/from16 v11, p9

    move-object/from16 v19, v0

    move/from16 v38, v1

    goto :goto_10

    :cond_10
    move-object/from16 v15, p7

    move-object/from16 v11, p9

    move-object/from16 v19, v0

    move/from16 v38, v1

    move-object/from16 v8, v25

    :goto_10
    move-object/from16 v10, v31

    move/from16 v0, v26

    :goto_11
    if-eqz v29, :cond_11

    .line 559
    :try_start_8
    iget v1, v5, Landroid/media/MediaCodec$BufferInfo;->size:I

    if-lez v1, :cond_11

    .line 560
    invoke-virtual {v4, v7}, Landroid/media/MediaCodec;->getOutputBuffer(I)Ljava/nio/ByteBuffer;

    move-result-object v1

    if-eqz v1, :cond_11

    .line 562
    iget v12, v5, Landroid/media/MediaCodec$BufferInfo;->offset:I

    invoke-virtual {v1, v12}, Ljava/nio/ByteBuffer;->position(I)Ljava/nio/Buffer;

    move-result-object v12

    check-cast v12, Ljava/nio/ByteBuffer;

    .line 563
    iget v12, v5, Landroid/media/MediaCodec$BufferInfo;->offset:I

    iget v13, v5, Landroid/media/MediaCodec$BufferInfo;->size:I

    add-int/2addr v12, v13

    invoke-virtual {v1, v12}, Ljava/nio/ByteBuffer;->limit(I)Ljava/nio/Buffer;

    move-result-object v12

    check-cast v12, Ljava/nio/ByteBuffer;

    .line 564
    iget v12, v5, Landroid/media/MediaCodec$BufferInfo;->size:I

    new-array v13, v12, [B

    .line 565
    invoke-virtual {v1, v13}, Ljava/nio/ByteBuffer;->get([B)Ljava/nio/ByteBuffer;

    .line 566
    new-instance v1, Landroid/media/MediaCodec$BufferInfo;

    invoke-direct {v1}, Landroid/media/MediaCodec$BufferInfo;-><init>()V

    const/16 v21, 0x0

    .line 567
    iget-wide v2, v5, Landroid/media/MediaCodec$BufferInfo;->presentationTimeUs:J

    iget v6, v5, Landroid/media/MediaCodec$BufferInfo;->flags:I

    move-object/from16 v20, v1

    move/from16 v22, v12

    move-wide/from16 v23, v2

    move/from16 v25, v6

    invoke-virtual/range {v20 .. v25}, Landroid/media/MediaCodec$BufferInfo;->set(IIJI)V

    .line 568
    invoke-static {v13}, Ljava/nio/ByteBuffer;->wrap([B)Ljava/nio/ByteBuffer;

    move-result-object v2

    invoke-virtual {v10, v0, v2, v1}, Landroid/media/MediaMuxer;->writeSampleData(ILjava/nio/ByteBuffer;Landroid/media/MediaCodec$BufferInfo;)V

    .line 571
    :cond_11
    iget v1, v5, Landroid/media/MediaCodec$BufferInfo;->flags:I

    const/4 v2, 0x0

    .line 572
    invoke-virtual {v4, v7, v2}, Landroid/media/MediaCodec;->releaseOutputBuffer(IZ)V
    :try_end_8
    .catchall {:try_start_8 .. :try_end_8} :catchall_3

    and-int/lit8 v1, v1, 0x4

    move/from16 v26, v0

    move-object/from16 v25, v8

    if-eqz v1, :cond_13

    move/from16 v27, v33

    goto :goto_13

    :catchall_3
    move-exception v0

    goto :goto_15

    :cond_12
    move-object/from16 v15, p7

    move-object/from16 v11, p9

    move-object/from16 v19, v0

    move/from16 v38, v1

    move-object/from16 v8, v25

    :goto_12
    move-object/from16 v10, v31

    const/4 v2, 0x0

    :cond_13
    :goto_13
    move/from16 v15, p3

    move-object v12, v4

    move-object v1, v5

    move-object v2, v10

    move-object/from16 v13, v17

    move-object/from16 v0, v19

    move/from16 v4, v30

    move-object/from16 v3, v32

    move-object/from16 v5, v34

    move-object/from16 v6, v35

    move-object/from16 v7, v36

    move-object/from16 v8, v37

    move/from16 v9, v38

    move-object/from16 v10, v39

    move-object/from16 v11, v40

    goto/16 :goto_9

    :catchall_4
    move-exception v0

    :goto_14
    move-object/from16 v10, v31

    .line 577
    :goto_15
    :try_start_9
    invoke-virtual {v4}, Landroid/media/MediaCodec;->stop()V
    :try_end_9
    .catch Ljava/lang/Exception; {:try_start_9 .. :try_end_9} :catch_2

    .line 578
    :catch_2
    :try_start_a
    invoke-virtual {v4}, Landroid/media/MediaCodec;->release()V
    :try_end_a
    .catch Ljava/lang/Exception; {:try_start_a .. :try_end_a} :catch_3

    :catch_3
    if-eqz v29, :cond_14

    .line 579
    :try_start_b
    invoke-virtual {v10}, Landroid/media/MediaMuxer;->stop()V
    :try_end_b
    .catch Ljava/lang/Exception; {:try_start_b .. :try_end_b} :catch_4

    .line 580
    :catch_4
    :cond_14
    :try_start_c
    invoke-virtual {v10}, Landroid/media/MediaMuxer;->release()V
    :try_end_c
    .catch Ljava/lang/Exception; {:try_start_c .. :try_end_c} :catch_5

    .line 581
    :catch_5
    :try_start_d
    invoke-virtual/range {v37 .. v37}, Landroid/graphics/Bitmap;->recycle()V
    :try_end_d
    .catch Ljava/lang/Exception; {:try_start_d .. :try_end_d} :catch_6

    .line 582
    :catch_6
    :try_start_e
    invoke-virtual/range {v36 .. v36}, Landroid/graphics/Bitmap;->recycle()V
    :try_end_e
    .catch Ljava/lang/Exception; {:try_start_e .. :try_end_e} :catch_7

    .line 583
    :catch_7
    throw v0

    :cond_15
    move-object v10, v2

    move-object/from16 v36, v7

    move-object/from16 v37, v8

    move-object v4, v12

    .line 577
    :try_start_f
    invoke-virtual {v4}, Landroid/media/MediaCodec;->stop()V
    :try_end_f
    .catch Ljava/lang/Exception; {:try_start_f .. :try_end_f} :catch_8

    .line 578
    :catch_8
    :try_start_10
    invoke-virtual {v4}, Landroid/media/MediaCodec;->release()V
    :try_end_10
    .catch Ljava/lang/Exception; {:try_start_10 .. :try_end_10} :catch_9

    :catch_9
    if-eqz v29, :cond_16

    .line 579
    :try_start_11
    invoke-virtual {v10}, Landroid/media/MediaMuxer;->stop()V
    :try_end_11
    .catch Ljava/lang/Exception; {:try_start_11 .. :try_end_11} :catch_a

    .line 580
    :catch_a
    :cond_16
    :try_start_12
    invoke-virtual {v10}, Landroid/media/MediaMuxer;->release()V
    :try_end_12
    .catch Ljava/lang/Exception; {:try_start_12 .. :try_end_12} :catch_b

    .line 581
    :catch_b
    :try_start_13
    invoke-virtual/range {v37 .. v37}, Landroid/graphics/Bitmap;->recycle()V
    :try_end_13
    .catch Ljava/lang/Exception; {:try_start_13 .. :try_end_13} :catch_c

    .line 582
    :catch_c
    :try_start_14
    invoke-virtual/range {v36 .. v36}, Landroid/graphics/Bitmap;->recycle()V
    :try_end_14
    .catch Ljava/lang/Exception; {:try_start_14 .. :try_end_14} :catch_d

    :catch_d
    return-void
.end method

.method private static fail(Landroid/app/Activity;Ljava/lang/String;)V
    .locals 1

    .line 226
    new-instance v0, Lapp/youssef/adhkar/AyahVideo$3;

    invoke-direct {v0, p1, p0}, Lapp/youssef/adhkar/AyahVideo$3;-><init>(Ljava/lang/String;Landroid/app/Activity;)V

    invoke-virtual {p0, v0}, Landroid/app/Activity;->runOnUiThread(Ljava/lang/Runnable;)V

    return-void
.end method

.method private static fillEstimate(Lapp/youssef/adhkar/AyahVideo$Plan;I)V
    .locals 16

    move-object/from16 v0, p0

    .line 864
    iget-object v1, v0, Lapp/youssef/adhkar/AyahVideo$Plan;->wcs:[[I

    aget-object v1, v1, p1

    const/4 v2, 0x0

    if-nez v1, :cond_0

    move v1, v2

    goto :goto_0

    :cond_0
    iget-object v1, v0, Lapp/youssef/adhkar/AyahVideo$Plan;->wcs:[[I

    aget-object v1, v1, p1

    array-length v1, v1

    :goto_0
    const/4 v3, 0x1

    if-ge v1, v3, :cond_1

    return-void

    .line 866
    :cond_1
    iget-object v3, v0, Lapp/youssef/adhkar/AyahVideo$Plan;->dur:[J

    aget-wide v4, v3, p1

    const-wide/16 v6, 0x8c

    sub-long/2addr v4, v6

    const-wide/16 v6, 0x1f4

    .line 867
    invoke-static {v6, v7, v4, v5}, Ljava/lang/Math;->max(JJ)J

    move-result-wide v3

    const-wide/16 v5, 0x0

    move v7, v2

    move-wide v8, v5

    :goto_1
    const-wide/16 v10, -0x1

    if-ge v7, v1, :cond_3

    .line 870
    iget-object v12, v0, Lapp/youssef/adhkar/AyahVideo$Plan;->wt0:[[J

    aget-object v12, v12, p1

    aget-wide v13, v12, v7

    cmp-long v10, v13, v10

    if-eqz v10, :cond_2

    goto :goto_2

    .line 871
    :cond_2
    iget-object v10, v0, Lapp/youssef/adhkar/AyahVideo$Plan;->text:[Ljava/lang/String;

    aget-object v10, v10, p1

    iget-object v11, v0, Lapp/youssef/adhkar/AyahVideo$Plan;->wcs:[[I

    aget-object v11, v11, p1

    aget v11, v11, v7

    iget-object v12, v0, Lapp/youssef/adhkar/AyahVideo$Plan;->wce:[[I

    aget-object v12, v12, p1

    aget v12, v12, v7

    invoke-static {v10, v11, v12}, Lapp/youssef/adhkar/AyahVideo;->letters(Ljava/lang/String;II)I

    move-result v10

    int-to-long v10, v10

    add-long/2addr v8, v10

    :goto_2
    add-int/lit8 v7, v7, 0x1

    goto :goto_1

    :cond_3
    cmp-long v5, v8, v5

    if-gtz v5, :cond_4

    return-void

    :cond_4
    const-wide/16 v5, 0x0

    :goto_3
    if-ge v2, v1, :cond_6

    .line 876
    iget-object v7, v0, Lapp/youssef/adhkar/AyahVideo$Plan;->wt0:[[J

    aget-object v7, v7, p1

    aget-wide v12, v7, v2

    cmp-long v7, v12, v10

    if-eqz v7, :cond_5

    goto :goto_4

    :cond_5
    long-to-double v12, v3

    .line 877
    iget-object v7, v0, Lapp/youssef/adhkar/AyahVideo$Plan;->text:[Ljava/lang/String;

    aget-object v7, v7, p1

    iget-object v14, v0, Lapp/youssef/adhkar/AyahVideo$Plan;->wcs:[[I

    aget-object v14, v14, p1

    aget v14, v14, v2

    iget-object v15, v0, Lapp/youssef/adhkar/AyahVideo$Plan;->wce:[[I

    aget-object v15, v15, p1

    aget v15, v15, v2

    invoke-static {v7, v14, v15}, Lapp/youssef/adhkar/AyahVideo;->letters(Ljava/lang/String;II)I

    move-result v7

    int-to-double v14, v7

    mul-double/2addr v12, v14

    long-to-double v14, v8

    div-double/2addr v12, v14

    .line 878
    iget-object v7, v0, Lapp/youssef/adhkar/AyahVideo$Plan;->wt0:[[J

    aget-object v7, v7, p1

    invoke-static {v5, v6}, Ljava/lang/Math;->round(D)J

    move-result-wide v14

    aput-wide v14, v7, v2

    .line 879
    iget-object v7, v0, Lapp/youssef/adhkar/AyahVideo$Plan;->wt1:[[J

    aget-object v7, v7, p1

    add-double/2addr v5, v12

    invoke-static {v5, v6}, Ljava/lang/Math;->round(D)J

    move-result-wide v12

    aput-wide v12, v7, v2

    :goto_4
    add-int/lit8 v2, v2, 0x1

    goto :goto_3

    :cond_6
    return-void
.end method

.method private static fillYuv(Landroid/media/Image;[III)V
    .locals 21

    move/from16 v0, p2

    .line 911
    invoke-virtual/range {p0 .. p0}, Landroid/media/Image;->getPlanes()[Landroid/media/Image$Plane;

    move-result-object v1

    const/4 v2, 0x0

    .line 912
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

    .line 913
    aget-object v8, v1, v2

    invoke-virtual {v8}, Landroid/media/Image$Plane;->getRowStride()I

    move-result v8

    aget-object v9, v1, v2

    invoke-virtual {v9}, Landroid/media/Image$Plane;->getPixelStride()I

    move-result v9

    .line 914
    aget-object v10, v1, v4

    invoke-virtual {v10}, Landroid/media/Image$Plane;->getRowStride()I

    move-result v10

    aget-object v11, v1, v4

    invoke-virtual {v11}, Landroid/media/Image$Plane;->getPixelStride()I

    move-result v11

    .line 915
    aget-object v12, v1, v6

    invoke-virtual {v12}, Landroid/media/Image$Plane;->getRowStride()I

    move-result v12

    aget-object v1, v1, v6

    invoke-virtual {v1}, Landroid/media/Image$Plane;->getPixelStride()I

    move-result v1

    move/from16 v6, p3

    move v13, v2

    :goto_0
    if-ge v13, v6, :cond_9

    mul-int v14, v13, v8

    shr-int/lit8 v15, v13, 0x1

    mul-int v16, v15, v10

    mul-int/2addr v15, v12

    mul-int v17, v13, v0

    and-int/lit8 v18, v13, 0x1

    if-nez v18, :cond_0

    move/from16 v18, v4

    goto :goto_1

    :cond_0
    move/from16 v18, v2

    :goto_1
    if-ge v2, v0, :cond_8

    add-int v19, v17, v2

    .line 920
    aget v4, p1, v19

    shr-int/lit8 v0, v4, 0x10

    const/16 v6, 0xff

    and-int/2addr v0, v6

    move/from16 v19, v8

    shr-int/lit8 v8, v4, 0x8

    and-int/2addr v8, v6

    and-int/2addr v4, v6

    mul-int/lit8 v20, v0, 0x42

    mul-int/lit16 v6, v8, 0x81

    add-int v20, v20, v6

    mul-int/lit8 v6, v4, 0x19

    add-int v6, v20, v6

    add-int/lit16 v6, v6, 0x80

    shr-int/lit8 v6, v6, 0x8

    add-int/lit8 v6, v6, 0x10

    move/from16 v20, v10

    if-gez v6, :cond_1

    const/4 v6, 0x0

    :cond_1
    const/16 v10, 0xff

    if-le v6, v10, :cond_2

    const/16 v6, 0xff

    :cond_2
    mul-int v10, v2, v9

    add-int/2addr v10, v14

    int-to-byte v6, v6

    .line 925
    invoke-virtual {v3, v10, v6}, Ljava/nio/ByteBuffer;->put(IB)Ljava/nio/ByteBuffer;

    if-eqz v18, :cond_7

    and-int/lit8 v6, v2, 0x1

    if-nez v6, :cond_7

    mul-int/lit8 v6, v0, -0x26

    mul-int/lit8 v10, v8, 0x4a

    sub-int/2addr v6, v10

    mul-int/lit8 v10, v4, 0x70

    add-int/2addr v6, v10

    add-int/lit16 v6, v6, 0x80

    shr-int/lit8 v6, v6, 0x8

    add-int/lit16 v6, v6, 0x80

    mul-int/lit8 v0, v0, 0x70

    mul-int/lit8 v8, v8, 0x5e

    sub-int/2addr v0, v8

    mul-int/lit8 v4, v4, 0x12

    sub-int/2addr v0, v4

    add-int/lit16 v0, v0, 0x80

    shr-int/lit8 v0, v0, 0x8

    add-int/lit16 v0, v0, 0x80

    if-gez v6, :cond_3

    const/16 v4, 0xff

    const/4 v10, 0x0

    goto :goto_2

    :cond_3
    move v10, v6

    const/16 v4, 0xff

    :goto_2
    if-le v10, v4, :cond_4

    move v10, v4

    :cond_4
    if-gez v0, :cond_5

    const/4 v0, 0x0

    :cond_5
    if-le v0, v4, :cond_6

    move v6, v4

    goto :goto_3

    :cond_6
    move v6, v0

    :goto_3
    shr-int/lit8 v0, v2, 0x1

    mul-int v4, v0, v11

    add-int v4, v16, v4

    int-to-byte v8, v10

    .line 933
    invoke-virtual {v5, v4, v8}, Ljava/nio/ByteBuffer;->put(IB)Ljava/nio/ByteBuffer;

    mul-int/2addr v0, v1

    add-int/2addr v0, v15

    int-to-byte v4, v6

    .line 934
    invoke-virtual {v7, v0, v4}, Ljava/nio/ByteBuffer;->put(IB)Ljava/nio/ByteBuffer;

    :cond_7
    add-int/lit8 v2, v2, 0x1

    move/from16 v0, p2

    move/from16 v6, p3

    move/from16 v8, v19

    move/from16 v10, v20

    const/4 v4, 0x1

    goto/16 :goto_1

    :cond_8
    move/from16 v19, v8

    move/from16 v20, v10

    add-int/lit8 v13, v13, 0x1

    move/from16 v0, p2

    move/from16 v6, p3

    const/4 v2, 0x0

    const/4 v4, 0x1

    goto/16 :goto_0

    :cond_9
    return-void
.end method

.method private static js(Ljava/lang/String;)V
    .locals 2

    .line 252
    :try_start_0
    sget-object v0, Lapp/youssef/adhkar/MainActivity;->WEB:Landroid/webkit/WebView;

    if-eqz v0, :cond_0

    const/4 v1, 0x0

    .line 253
    invoke-virtual {v0, p0, v1}, Landroid/webkit/WebView;->evaluateJavascript(Ljava/lang/String;Landroid/webkit/ValueCallback;)V
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    :catch_0
    :cond_0
    return-void
.end method

.method private static letters(Ljava/lang/String;II)I
    .locals 3

    const/4 v0, 0x0

    .line 852
    invoke-static {v0, p1}, Ljava/lang/Math;->max(II)I

    move-result p1

    :goto_0
    invoke-virtual {p0}, Ljava/lang/String;->length()I

    move-result v1

    invoke-static {v1, p2}, Ljava/lang/Math;->min(II)I

    move-result v1

    if-ge p1, v1, :cond_5

    .line 853
    invoke-virtual {p0, p1}, Ljava/lang/String;->charAt(I)C

    move-result v1

    const/16 v2, 0x64b

    if-lt v1, v2, :cond_0

    const/16 v2, 0x652

    if-gt v1, v2, :cond_0

    goto :goto_1

    :cond_0
    const/16 v2, 0x670

    if-eq v1, v2, :cond_4

    const/16 v2, 0x640

    if-eq v1, v2, :cond_4

    const/16 v2, 0x6dd

    if-ne v1, v2, :cond_1

    goto :goto_1

    :cond_1
    const/16 v2, 0x6d6

    if-lt v1, v2, :cond_2

    const/16 v2, 0x6ed

    if-gt v1, v2, :cond_2

    goto :goto_1

    :cond_2
    const/16 v2, 0x20

    if-gt v1, v2, :cond_3

    goto :goto_1

    :cond_3
    add-int/lit8 v0, v0, 0x1

    :cond_4
    :goto_1
    add-int/lit8 p1, p1, 0x1

    goto :goto_0

    :cond_5
    const/4 p0, 0x1

    if-ge v0, p0, :cond_6

    move v0, p0

    :cond_6
    return v0
.end method

.method private static mkLayout(Ljava/lang/String;Landroid/text/TextPaint;I)Landroid/text/Layout;
    .locals 1

    const v0, 0x3fb5c28f    # 1.42f

    .line 607
    invoke-static {p0, p1, p2, v0}, Lapp/youssef/adhkar/AyahVideo;->mkLayout(Ljava/lang/String;Landroid/text/TextPaint;IF)Landroid/text/Layout;

    move-result-object p0

    return-object p0
.end method

.method private static mkLayout(Ljava/lang/String;Landroid/text/TextPaint;IF)Landroid/text/Layout;
    .locals 2

    .line 612
    invoke-virtual {p0}, Ljava/lang/String;->length()I

    move-result v0

    const/4 v1, 0x0

    invoke-static {p0, v1, v0, p1, p2}, Landroid/text/StaticLayout$Builder;->obtain(Ljava/lang/CharSequence;IILandroid/text/TextPaint;I)Landroid/text/StaticLayout$Builder;

    move-result-object p0

    sget-object p1, Landroid/text/Layout$Alignment;->ALIGN_CENTER:Landroid/text/Layout$Alignment;

    .line 613
    invoke-virtual {p0, p1}, Landroid/text/StaticLayout$Builder;->setAlignment(Landroid/text/Layout$Alignment;)Landroid/text/StaticLayout$Builder;

    move-result-object p0

    sget-object p1, Landroid/text/TextDirectionHeuristics;->RTL:Landroid/text/TextDirectionHeuristic;

    .line 614
    invoke-virtual {p0, p1}, Landroid/text/StaticLayout$Builder;->setTextDirection(Landroid/text/TextDirectionHeuristic;)Landroid/text/StaticLayout$Builder;

    move-result-object p0

    const/4 p1, 0x0

    .line 615
    invoke-virtual {p0, p1, p3}, Landroid/text/StaticLayout$Builder;->setLineSpacing(FF)Landroid/text/StaticLayout$Builder;

    move-result-object p0

    .line 616
    invoke-virtual {p0, v1}, Landroid/text/StaticLayout$Builder;->setIncludePad(Z)Landroid/text/StaticLayout$Builder;

    move-result-object p0

    .line 617
    invoke-virtual {p0}, Landroid/text/StaticLayout$Builder;->build()Landroid/text/StaticLayout;

    move-result-object p0

    return-object p0
.end method

.method private static msg(Ljava/lang/Throwable;)Ljava/lang/String;
    .locals 2

    .line 71
    invoke-virtual {p0}, Ljava/lang/Throwable;->getMessage()Ljava/lang/String;

    move-result-object v0

    if-eqz v0, :cond_0

    .line 72
    invoke-virtual {v0}, Ljava/lang/String;->length()I

    move-result v1

    if-nez v1, :cond_1

    :cond_0
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    move-result-object p0

    invoke-virtual {p0}, Ljava/lang/Class;->getSimpleName()Ljava/lang/String;

    move-result-object v0

    :cond_1
    return-object v0
.end method

.method private static progress(Landroid/app/Activity;D)V
    .locals 2

    const-wide v0, 0x408f400000000000L    # 1000.0

    mul-double/2addr p1, v0

    .line 258
    invoke-static {p1, p2}, Ljava/lang/Math;->round(D)J

    move-result-wide p1

    long-to-double p1, p1

    div-double/2addr p1, v0

    new-instance v0, Ljava/lang/StringBuilder;

    const-string v1, "App.vsProgress&&App.vsProgress("

    invoke-direct {v0, v1}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    invoke-virtual {v0, p1, p2}, Ljava/lang/StringBuilder;->append(D)Ljava/lang/StringBuilder;

    const-string p1, ")"

    invoke-virtual {v0, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    move-result-object p1

    .line 259
    new-instance p2, Lapp/youssef/adhkar/AyahVideo$4;

    invoke-direct {p2, p1}, Lapp/youssef/adhkar/AyahVideo$4;-><init>(Ljava/lang/String;)V

    invoke-virtual {p0, p2}, Landroid/app/Activity;->runOnUiThread(Ljava/lang/Runnable;)V

    return-void
.end method

.method private static rectOf(Landroid/text/Layout;II)[F
    .locals 4

    const/4 v0, 0x0

    if-eqz p0, :cond_2

    if-ltz p1, :cond_2

    if-le p2, p1, :cond_2

    .line 886
    invoke-virtual {p0}, Landroid/text/Layout;->getText()Ljava/lang/CharSequence;

    move-result-object v1

    invoke-interface {v1}, Ljava/lang/CharSequence;->length()I

    move-result v1

    if-le p2, v1, :cond_0

    goto :goto_0

    .line 887
    :cond_0
    invoke-virtual {p0, p1}, Landroid/text/Layout;->getLineForOffset(I)I

    move-result v1

    add-int/lit8 v2, p2, -0x1

    .line 888
    invoke-virtual {p0, v2}, Landroid/text/Layout;->getLineForOffset(I)I

    move-result v2

    if-ne v1, v2, :cond_2

    if-ltz v1, :cond_2

    .line 889
    invoke-virtual {p0}, Landroid/text/Layout;->getLineCount()I

    move-result v2

    if-lt v1, v2, :cond_1

    goto :goto_0

    .line 890
    :cond_1
    invoke-virtual {p0, p1}, Landroid/text/Layout;->getPrimaryHorizontal(I)F

    move-result p1

    .line 891
    invoke-virtual {p0, p2}, Landroid/text/Layout;->getPrimaryHorizontal(I)F

    move-result p2

    .line 892
    invoke-virtual {p0, v1}, Landroid/text/Layout;->getLineBaseline(I)I

    move-result v0

    .line 893
    invoke-virtual {p0}, Landroid/text/Layout;->getPaint()Landroid/text/TextPaint;

    move-result-object p0

    invoke-virtual {p0}, Landroid/text/TextPaint;->getFontMetrics()Landroid/graphics/Paint$FontMetrics;

    move-result-object p0

    int-to-float v0, v0

    .line 894
    iget v1, p0, Landroid/graphics/Paint$FontMetrics;->ascent:F

    const v2, 0x3f6b851f    # 0.92f

    mul-float/2addr v1, v2

    add-float/2addr v1, v0

    .line 895
    iget p0, p0, Landroid/graphics/Paint$FontMetrics;->descent:F

    const v2, 0x3ed70a3d    # 0.42f

    mul-float/2addr p0, v2

    add-float/2addr v0, p0

    const/4 p0, 0x4

    new-array p0, p0, [F

    const/4 v2, 0x0

    .line 896
    invoke-static {p1, p2}, Ljava/lang/Math;->min(FF)F

    move-result v3

    aput v3, p0, v2

    invoke-static {p1, p2}, Ljava/lang/Math;->max(FF)F

    move-result p1

    const/4 p2, 0x1

    aput p1, p0, p2

    const/4 p1, 0x2

    aput v1, p0, p1

    const/4 p1, 0x3

    aput v0, p0, p1

    return-object p0

    :cond_2
    :goto_0
    return-object v0
.end method

.method private static run0(Landroid/app/Activity;Ljava/lang/String;Ljava/lang/String;III)V
    .locals 27

    move-object/from16 v12, p0

    const-string v0, ""

    if-eqz p2, :cond_1

    .line 91
    invoke-virtual/range {p2 .. p2}, Ljava/lang/String;->length()I

    move-result v1

    if-nez v1, :cond_0

    goto :goto_0

    :cond_0
    move-object/from16 v1, p2

    goto :goto_1

    :cond_1
    :goto_0
    const-string v1, "ayahvideo"

    :goto_1
    invoke-static {v1}, Lapp/youssef/adhkar/AyahVideo;->safe(Ljava/lang/String;)Ljava/lang/String;

    move-result-object v1

    .line 92
    new-instance v2, Ljava/io/File;

    invoke-virtual/range {p0 .. p0}, Landroid/app/Activity;->getCacheDir()Ljava/io/File;

    move-result-object v3

    const-string v4, "share"

    invoke-direct {v2, v3, v4}, Ljava/io/File;-><init>(Ljava/io/File;Ljava/lang/String;)V

    .line 93
    invoke-virtual {v2}, Ljava/io/File;->exists()Z

    move-result v3

    if-nez v3, :cond_2

    invoke-virtual {v2}, Ljava/io/File;->mkdirs()Z

    .line 94
    :cond_2
    new-instance v13, Ljava/io/File;

    new-instance v3, Ljava/lang/StringBuilder;

    invoke-direct {v3}, Ljava/lang/StringBuilder;-><init>()V

    invoke-virtual {v3, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    const-string v4, ".mp4"

    invoke-virtual {v3, v4}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    invoke-virtual {v3}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    move-result-object v3

    invoke-direct {v13, v2, v3}, Ljava/io/File;-><init>(Ljava/io/File;Ljava/lang/String;)V

    .line 95
    invoke-virtual {v13}, Ljava/io/File;->exists()Z

    move-result v3

    if-eqz v3, :cond_3

    invoke-virtual {v13}, Ljava/io/File;->delete()Z

    .line 99
    :cond_3
    :try_start_0
    new-instance v3, Lorg/json/JSONObject;

    move-object/from16 v4, p1

    invoke-direct {v3, v4}, Lorg/json/JSONObject;-><init>(Ljava/lang/String;)V

    const-string v4, "segs"

    .line 100
    invoke-virtual {v3, v4}, Lorg/json/JSONObject;->getJSONArray(Ljava/lang/String;)Lorg/json/JSONArray;

    move-result-object v4

    .line 101
    invoke-virtual {v4}, Lorg/json/JSONArray;->length()I

    move-result v5

    const/4 v14, 0x1

    if-lt v5, v14, :cond_1f

    const-string v6, "reciter"

    .line 103
    invoke-virtual {v3, v6, v0}, Lorg/json/JSONObject;->optString(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    move-result-object v15

    const-string v6, "surah"

    .line 104
    invoke-virtual {v3, v6, v0}, Lorg/json/JSONObject;->optString(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    move-result-object v16

    const-string v6, "day"

    const-string v7, "theme"

    const-string v8, "night"

    .line 105
    invoke-virtual {v3, v7, v8}, Lorg/json/JSONObject;->optString(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    move-result-object v3

    invoke-virtual {v6, v3}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    move-result v3

    xor-int/lit8 v17, v3, 0x1

    if-lez p3, :cond_4

    move/from16 v3, p3

    goto :goto_2

    :cond_4
    const/16 v3, 0x438

    :goto_2
    and-int/lit8 v3, v3, -0x2

    if-lez p4, :cond_5

    move/from16 v6, p4

    goto :goto_3

    :cond_5
    const/16 v6, 0x780

    :goto_3
    and-int/lit8 v6, v6, -0x2

    .line 109
    new-instance v11, Lapp/youssef/adhkar/AyahVideo$Plan;

    const/4 v10, 0x0

    invoke-direct {v11, v10}, Lapp/youssef/adhkar/AyahVideo$Plan;-><init>(Lapp/youssef/adhkar/AyahVideo$Plan-IA;)V

    .line 110
    iput v5, v11, Lapp/youssef/adhkar/AyahVideo$Plan;->n:I

    .line 111
    new-array v7, v5, [Ljava/lang/String;

    iput-object v7, v11, Lapp/youssef/adhkar/AyahVideo$Plan;->text:[Ljava/lang/String;

    .line 112
    new-array v7, v5, [Ljava/lang/String;

    iput-object v7, v11, Lapp/youssef/adhkar/AyahVideo$Plan;->label:[Ljava/lang/String;

    .line 113
    new-array v7, v5, [Ljava/lang/String;

    iput-object v7, v11, Lapp/youssef/adhkar/AyahVideo$Plan;->url:[Ljava/lang/String;

    .line 114
    new-array v7, v5, [J

    iput-object v7, v11, Lapp/youssef/adhkar/AyahVideo$Plan;->dur:[J

    .line 115
    new-array v7, v5, [J

    iput-object v7, v11, Lapp/youssef/adhkar/AyahVideo$Plan;->start:[J

    const/4 v7, 0x0

    :goto_4
    const-wide/16 v18, 0x0

    if-ge v7, v5, :cond_11

    .line 120
    invoke-virtual {v4, v7}, Lorg/json/JSONArray;->getJSONObject(I)Lorg/json/JSONObject;

    move-result-object v10

    .line 121
    iget-object v8, v11, Lapp/youssef/adhkar/AyahVideo$Plan;->text:[Ljava/lang/String;

    const-string v9, "text"

    invoke-virtual {v10, v9, v0}, Lorg/json/JSONObject;->optString(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    move-result-object v9

    aput-object v9, v8, v7

    .line 122
    iget-object v8, v11, Lapp/youssef/adhkar/AyahVideo$Plan;->label:[Ljava/lang/String;

    const-string v9, "label"

    invoke-virtual {v10, v9, v0}, Lorg/json/JSONObject;->optString(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    move-result-object v9

    aput-object v9, v8, v7

    .line 123
    iget-object v8, v11, Lapp/youssef/adhkar/AyahVideo$Plan;->url:[Ljava/lang/String;

    const-string v9, "audio"

    invoke-virtual {v10, v9, v0}, Lorg/json/JSONObject;->optString(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    move-result-object v9

    aput-object v9, v8, v7

    .line 124
    iget-object v8, v11, Lapp/youssef/adhkar/AyahVideo$Plan;->est:[Z

    if-nez v8, :cond_6

    .line 125
    new-array v8, v5, [Z

    iput-object v8, v11, Lapp/youssef/adhkar/AyahVideo$Plan;->est:[Z

    .line 126
    new-array v8, v5, [[I

    iput-object v8, v11, Lapp/youssef/adhkar/AyahVideo$Plan;->wcs:[[I

    new-array v8, v5, [[I

    iput-object v8, v11, Lapp/youssef/adhkar/AyahVideo$Plan;->wce:[[I

    .line 127
    new-array v8, v5, [[J

    iput-object v8, v11, Lapp/youssef/adhkar/AyahVideo$Plan;->wt0:[[J

    new-array v8, v5, [[J

    iput-object v8, v11, Lapp/youssef/adhkar/AyahVideo$Plan;->wt1:[[J

    .line 129
    :cond_6
    iget-object v8, v11, Lapp/youssef/adhkar/AyahVideo$Plan;->est:[Z

    const-string v9, "est"

    invoke-virtual {v10, v9, v14}, Lorg/json/JSONObject;->optInt(Ljava/lang/String;I)I

    move-result v9

    if-ne v9, v14, :cond_7

    move v9, v14

    goto :goto_5

    :cond_7
    const/4 v9, 0x0

    :goto_5
    aput-boolean v9, v8, v7

    const-string v8, "words"

    .line 130
    invoke-virtual {v10, v8}, Lorg/json/JSONObject;->optJSONArray(Ljava/lang/String;)Lorg/json/JSONArray;

    move-result-object v8

    if-nez v8, :cond_8

    const/4 v9, 0x0

    goto :goto_6

    .line 131
    :cond_8
    invoke-virtual {v8}, Lorg/json/JSONArray;->length()I

    move-result v9

    .line 132
    :goto_6
    iget-object v10, v11, Lapp/youssef/adhkar/AyahVideo$Plan;->wcs:[[I

    new-array v14, v9, [I

    aput-object v14, v10, v7

    iget-object v10, v11, Lapp/youssef/adhkar/AyahVideo$Plan;->wce:[[I

    new-array v14, v9, [I

    aput-object v14, v10, v7

    .line 133
    iget-object v10, v11, Lapp/youssef/adhkar/AyahVideo$Plan;->wt0:[[J

    new-array v14, v9, [J

    aput-object v14, v10, v7

    iget-object v10, v11, Lapp/youssef/adhkar/AyahVideo$Plan;->wt1:[[J

    new-array v14, v9, [J

    aput-object v14, v10, v7

    const/4 v10, 0x0

    :goto_7
    if-ge v10, v9, :cond_d

    .line 135
    invoke-virtual {v8, v10}, Lorg/json/JSONArray;->optJSONArray(I)Lorg/json/JSONArray;

    move-result-object v14

    move-object/from16 v21, v0

    .line 136
    iget-object v0, v11, Lapp/youssef/adhkar/AyahVideo$Plan;->wcs:[[I

    aget-object v0, v0, v7

    if-nez v14, :cond_9

    move-object/from16 v22, v4

    const/16 v23, 0x0

    goto :goto_8

    :cond_9
    move-object/from16 v22, v4

    const/4 v4, 0x0

    invoke-virtual {v14, v4}, Lorg/json/JSONArray;->optInt(I)I

    move-result v23

    :goto_8
    aput v23, v0, v10

    .line 137
    iget-object v0, v11, Lapp/youssef/adhkar/AyahVideo$Plan;->wce:[[I

    aget-object v0, v0, v7

    if-nez v14, :cond_a

    const/16 v23, 0x0

    goto :goto_9

    :cond_a
    const/4 v4, 0x1

    invoke-virtual {v14, v4}, Lorg/json/JSONArray;->optInt(I)I

    move-result v23

    :goto_9
    aput v23, v0, v10

    .line 138
    iget-object v0, v11, Lapp/youssef/adhkar/AyahVideo$Plan;->wt0:[[J

    aget-object v0, v0, v7

    move-object v4, v8

    move/from16 v23, v9

    const-wide/16 v8, -0x2

    if-nez v14, :cond_b

    move-object/from16 v24, v4

    move-wide/from16 v25, v8

    goto :goto_a

    :cond_b
    move-object/from16 v24, v4

    const/4 v4, 0x2

    invoke-virtual {v14, v4, v8, v9}, Lorg/json/JSONArray;->optLong(IJ)J

    move-result-wide v25

    :goto_a
    aput-wide v25, v0, v10

    .line 139
    iget-object v0, v11, Lapp/youssef/adhkar/AyahVideo$Plan;->wt1:[[J

    aget-object v0, v0, v7

    if-nez v14, :cond_c

    goto :goto_b

    :cond_c
    const/4 v4, 0x3

    invoke-virtual {v14, v4, v8, v9}, Lorg/json/JSONArray;->optLong(IJ)J

    move-result-wide v8

    :goto_b
    aput-wide v8, v0, v10

    add-int/lit8 v10, v10, 0x1

    move-object/from16 v0, v21

    move-object/from16 v4, v22

    move/from16 v9, v23

    move-object/from16 v8, v24

    goto :goto_7

    :cond_d
    move-object/from16 v21, v0

    move-object/from16 v22, v4

    .line 141
    new-instance v0, Ljava/io/File;

    new-instance v4, Ljava/lang/StringBuilder;

    invoke-direct {v4}, Ljava/lang/StringBuilder;-><init>()V

    invoke-virtual {v4, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    const-string v8, "_"

    invoke-virtual {v4, v8}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    invoke-virtual {v4, v7}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    const-string v8, ".mp3"

    invoke-virtual {v4, v8}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    invoke-virtual {v4}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    move-result-object v4

    invoke-direct {v0, v2, v4}, Ljava/io/File;-><init>(Ljava/io/File;Ljava/lang/String;)V

    .line 142
    iget-object v4, v11, Lapp/youssef/adhkar/AyahVideo$Plan;->url:[Ljava/lang/String;

    aget-object v4, v4, v7

    invoke-static {v4, v0}, Lapp/youssef/adhkar/AyahVideo;->download(Ljava/lang/String;Ljava/io/File;)V

    .line 143
    invoke-static {v0}, Lapp/youssef/adhkar/AyahVideo;->durationMs(Ljava/io/File;)J

    move-result-wide v8

    cmp-long v4, v8, v18

    if-gtz v4, :cond_e

    const-wide/16 v8, 0xdac

    :cond_e
    move/from16 v4, p5

    move-object v10, v1

    move-object v14, v2

    int-to-long v1, v4

    cmp-long v18, v1, v8

    if-lez v18, :cond_f

    move-wide v8, v1

    :cond_f
    const-wide/32 v1, 0xea60

    cmp-long v18, v8, v1

    if-lez v18, :cond_10

    move-wide v8, v1

    .line 147
    :cond_10
    iget-object v1, v11, Lapp/youssef/adhkar/AyahVideo$Plan;->dur:[J

    aput-wide v8, v1, v7

    .line 148
    iget-object v1, v11, Lapp/youssef/adhkar/AyahVideo$Plan;->files:Ljava/util/ArrayList;

    invoke-virtual {v1, v0}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    add-int/lit8 v7, v7, 0x1

    int-to-double v0, v7

    const-wide v8, 0x3fc999999999999aL    # 0.2

    mul-double/2addr v0, v8

    int-to-double v8, v5

    div-double/2addr v0, v8

    const-wide v8, 0x3fa47ae147ae147bL    # 0.04

    add-double/2addr v0, v8

    .line 149
    invoke-static {v12, v0, v1}, Lapp/youssef/adhkar/AyahVideo;->progress(Landroid/app/Activity;D)V

    move-object v1, v10

    move-object v2, v14

    move-object/from16 v0, v21

    move-object/from16 v4, v22

    const/4 v10, 0x0

    const/4 v14, 0x1

    goto/16 :goto_4

    :cond_11
    move-wide/from16 v1, v18

    const/4 v0, 0x0

    :goto_c
    if-ge v0, v5, :cond_13

    .line 154
    iget-object v4, v11, Lapp/youssef/adhkar/AyahVideo$Plan;->dur:[J

    aget-wide v7, v4, v0

    add-long/2addr v7, v1

    const-wide/32 v9, 0x249f0

    cmp-long v4, v7, v9

    if-lez v4, :cond_12

    goto :goto_d

    .line 155
    :cond_12
    iget-object v4, v11, Lapp/youssef/adhkar/AyahVideo$Plan;->dur:[J

    aget-wide v7, v4, v0

    add-long/2addr v1, v7

    add-int/lit8 v0, v0, 0x1

    goto :goto_c

    :cond_13
    move v0, v5

    :goto_d
    const/4 v4, 0x1

    if-ge v0, v4, :cond_14

    const/4 v0, 0x1

    :cond_14
    if-ge v0, v5, :cond_16

    .line 159
    iput v0, v11, Lapp/youssef/adhkar/AyahVideo$Plan;->n:I

    move-wide/from16 v4, v18

    const/4 v1, 0x0

    :goto_e
    if-ge v1, v0, :cond_15

    .line 160
    iget-object v2, v11, Lapp/youssef/adhkar/AyahVideo$Plan;->dur:[J

    aget-wide v7, v2, v1

    add-long/2addr v4, v7

    add-int/lit8 v1, v1, 0x1

    goto :goto_e

    :cond_15
    move-wide v1, v4

    .line 162
    :cond_16
    iput-wide v1, v11, Lapp/youssef/adhkar/AyahVideo$Plan;->total:J

    const/4 v0, 0x0

    .line 164
    :goto_f
    iget v1, v11, Lapp/youssef/adhkar/AyahVideo$Plan;->n:I

    if-ge v0, v1, :cond_17

    iget-object v1, v11, Lapp/youssef/adhkar/AyahVideo$Plan;->start:[J

    aput-wide v18, v1, v0

    iget-object v1, v11, Lapp/youssef/adhkar/AyahVideo$Plan;->dur:[J

    aget-wide v4, v1, v0

    add-long v18, v18, v4

    add-int/lit8 v0, v0, 0x1

    goto :goto_f

    .line 167
    :cond_17
    iget-object v0, v11, Lapp/youssef/adhkar/AyahVideo$Plan;->est:[Z

    if-eqz v0, :cond_19

    const/4 v0, 0x0

    .line 168
    :goto_10
    iget v1, v11, Lapp/youssef/adhkar/AyahVideo$Plan;->n:I

    if-ge v0, v1, :cond_19

    iget-object v1, v11, Lapp/youssef/adhkar/AyahVideo$Plan;->est:[Z

    aget-boolean v1, v1, v0

    if-eqz v1, :cond_18

    invoke-static {v11, v0}, Lapp/youssef/adhkar/AyahVideo;->fillEstimate(Lapp/youssef/adhkar/AyahVideo$Plan;I)V

    :cond_18
    add-int/lit8 v0, v0, 0x1

    goto :goto_10

    .line 172
    :cond_19
    invoke-static {v11, v12}, Lapp/youssef/adhkar/AyahVideo;->buildPcm(Lapp/youssef/adhkar/AyahVideo$Plan;Landroid/app/Activity;)[S

    move-result-object v0

    iput-object v0, v11, Lapp/youssef/adhkar/AyahVideo$Plan;->pcm:[S

    const-wide v0, 0x3fd3333333333333L    # 0.3

    .line 173
    invoke-static {v12, v0, v1}, Lapp/youssef/adhkar/AyahVideo;->progress(Landroid/app/Activity;D)V

    .line 176
    new-instance v14, Ljava/util/ArrayList;

    invoke-direct {v14}, Ljava/util/ArrayList;-><init>()V

    .line 177
    new-instance v10, Ljava/util/ArrayList;

    invoke-direct {v10}, Ljava/util/ArrayList;-><init>()V

    const/4 v1, 0x1

    new-array v9, v1, [Landroid/media/MediaFormat;

    .line 179
    iget-object v0, v11, Lapp/youssef/adhkar/AyahVideo$Plan;->pcm:[S

    invoke-static {v0, v14, v10, v9}, Lapp/youssef/adhkar/AyahVideo;->encodeAac([SLjava/util/ArrayList;Ljava/util/ArrayList;[Landroid/media/MediaFormat;)V

    const/4 v1, 0x0

    aget-object v0, v9, v1

    if-eqz v0, :cond_1e

    const-wide v0, 0x3fd851eb851eb852L    # 0.38

    .line 181
    invoke-static {v12, v0, v1}, Lapp/youssef/adhkar/AyahVideo;->progress(Landroid/app/Activity;D)V

    const/4 v8, 0x2

    new-array v7, v8, [[I

    .line 184
    filled-new-array {v3, v6}, [I

    move-result-object v0

    const/4 v1, 0x0

    aput-object v0, v7, v1

    new-array v0, v8, [I

    mul-int/2addr v3, v8

    const/4 v2, 0x3

    div-int/2addr v3, v2

    and-int/lit8 v3, v3, -0x2

    aput v3, v0, v1

    mul-int/2addr v6, v8

    div-int/2addr v6, v2

    and-int/lit8 v1, v6, -0x2

    const/16 v18, 0x1

    aput v1, v0, v18

    aput-object v0, v7, v18
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    const/4 v0, 0x0

    const/4 v6, 0x0

    :goto_11
    if-ge v6, v8, :cond_1c

    .line 188
    :try_start_1
    aget-object v0, v7, v6
    :try_end_1
    .catch Ljava/lang/Exception; {:try_start_1 .. :try_end_1} :catch_2
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    const/16 v19, 0x0

    :try_start_2
    aget v3, v0, v19

    aget v4, v0, v18

    aget-object v0, v9, v19
    :try_end_2
    .catch Ljava/lang/Exception; {:try_start_2 .. :try_end_2} :catch_1
    .catchall {:try_start_2 .. :try_end_2} :catchall_0

    move-object/from16 v1, p0

    move-object v2, v11

    move/from16 v5, v17

    move/from16 v20, v6

    move-object v6, v15

    move-object/from16 v21, v7

    move-object/from16 v7, v16

    move/from16 v22, v8

    move-object v8, v14

    move/from16 v23, v19

    move-object/from16 v19, v9

    move-object v9, v10

    move-object/from16 v25, v10

    const/16 v24, 0x0

    move-object v10, v0

    move-object/from16 v26, v11

    move-object v11, v13

    :try_start_3
    invoke-static/range {v1 .. v11}, Lapp/youssef/adhkar/AyahVideo;->encodeVideo(Landroid/app/Activity;Lapp/youssef/adhkar/AyahVideo$Plan;IIZLjava/lang/String;Ljava/lang/String;Ljava/util/ArrayList;Ljava/util/ArrayList;Landroid/media/MediaFormat;Ljava/io/File;)V

    .line 189
    invoke-virtual {v13}, Ljava/io/File;->exists()Z

    move-result v0

    if-eqz v0, :cond_1a

    invoke-virtual {v13}, Ljava/io/File;->length()J

    move-result-wide v0

    const-wide/16 v2, 0x1388

    cmp-long v0, v0, v2

    if-lez v0, :cond_1a

    move-object/from16 v10, v24

    goto :goto_14

    .line 190
    :cond_1a
    new-instance v0, Ljava/lang/Exception;

    const-string v1, "empty-file"

    invoke-direct {v0, v1}, Ljava/lang/Exception;-><init>(Ljava/lang/String;)V
    :try_end_3
    .catch Ljava/lang/Exception; {:try_start_3 .. :try_end_3} :catch_0
    .catchall {:try_start_3 .. :try_end_3} :catchall_0

    goto :goto_13

    :catch_0
    move-exception v0

    goto :goto_12

    :catch_1
    move-exception v0

    move/from16 v20, v6

    move-object/from16 v21, v7

    move/from16 v22, v8

    move-object/from16 v25, v10

    move-object/from16 v26, v11

    move/from16 v23, v19

    const/16 v24, 0x0

    move-object/from16 v19, v9

    goto :goto_12

    :catch_2
    move-exception v0

    move/from16 v20, v6

    move-object/from16 v21, v7

    move/from16 v22, v8

    move-object/from16 v19, v9

    move-object/from16 v25, v10

    move-object/from16 v26, v11

    const/16 v23, 0x0

    const/16 v24, 0x0

    .line 193
    :goto_12
    :try_start_4
    invoke-virtual {v13}, Ljava/io/File;->exists()Z

    move-result v1

    if-eqz v1, :cond_1b

    invoke-virtual {v13}, Ljava/io/File;->delete()Z

    :cond_1b
    :goto_13
    add-int/lit8 v6, v20, 0x1

    move-object/from16 v9, v19

    move-object/from16 v7, v21

    move/from16 v8, v22

    move-object/from16 v10, v25

    move-object/from16 v11, v26

    goto/16 :goto_11

    :cond_1c
    const/16 v24, 0x0

    move-object v10, v0

    :goto_14
    if-nez v10, :cond_1d

    const-wide/high16 v0, 0x3ff0000000000000L    # 1.0

    .line 197
    invoke-static {v12, v0, v1}, Lapp/youssef/adhkar/AyahVideo;->progress(Landroid/app/Activity;D)V

    move-object/from16 v10, v24

    goto :goto_15

    .line 196
    :cond_1d
    throw v10

    .line 180
    :cond_1e
    new-instance v0, Ljava/lang/Exception;

    const-string v1, "aac-format"

    invoke-direct {v0, v1}, Ljava/lang/Exception;-><init>(Ljava/lang/String;)V

    throw v0

    .line 102
    :cond_1f
    new-instance v0, Ljava/lang/Exception;

    const-string v1, "no-segments"

    invoke-direct {v0, v1}, Ljava/lang/Exception;-><init>(Ljava/lang/String;)V

    throw v0
    :try_end_4
    .catchall {:try_start_4 .. :try_end_4} :catchall_0

    :catchall_0
    move-exception v0

    .line 199
    invoke-static {v0}, Lapp/youssef/adhkar/AyahVideo;->msg(Ljava/lang/Throwable;)Ljava/lang/String;

    move-result-object v10

    .line 202
    :goto_15
    new-instance v0, Lapp/youssef/adhkar/AyahVideo$2;

    invoke-direct {v0, v10, v12, v13}, Lapp/youssef/adhkar/AyahVideo$2;-><init>(Ljava/lang/String;Landroid/app/Activity;Ljava/io/File;)V

    invoke-virtual {v12, v0}, Landroid/app/Activity;->runOnUiThread(Ljava/lang/Runnable;)V

    return-void
.end method

.method private static safe(Ljava/lang/String;)Ljava/lang/String;
    .locals 4

    .line 237
    new-instance v0, Ljava/lang/StringBuilder;

    invoke-direct {v0}, Ljava/lang/StringBuilder;-><init>()V

    const/4 v1, 0x0

    .line 238
    :goto_0
    invoke-virtual {p0}, Ljava/lang/String;->length()I

    move-result v2

    if-ge v1, v2, :cond_5

    invoke-virtual {v0}, Ljava/lang/StringBuilder;->length()I

    move-result v2

    const/16 v3, 0x3c

    if-ge v2, v3, :cond_5

    .line 239
    invoke-virtual {p0, v1}, Ljava/lang/String;->charAt(I)C

    move-result v2

    const/16 v3, 0x61

    if-lt v2, v3, :cond_0

    const/16 v3, 0x7a

    if-le v2, v3, :cond_3

    :cond_0
    const/16 v3, 0x41

    if-lt v2, v3, :cond_1

    const/16 v3, 0x5a

    if-le v2, v3, :cond_3

    :cond_1
    const/16 v3, 0x30

    if-lt v2, v3, :cond_2

    const/16 v3, 0x39

    if-le v2, v3, :cond_3

    :cond_2
    const/16 v3, 0x2d

    if-eq v2, v3, :cond_3

    const/16 v3, 0x5f

    if-ne v2, v3, :cond_4

    .line 240
    :cond_3
    invoke-virtual {v0, v2}, Ljava/lang/StringBuilder;->append(C)Ljava/lang/StringBuilder;

    :cond_4
    add-int/lit8 v1, v1, 0x1

    goto :goto_0

    .line 242
    :cond_5
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->length()I

    move-result p0

    if-nez p0, :cond_6

    const-string p0, "ayahvideo"

    invoke-virtual {v0, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 243
    :cond_6
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    move-result-object p0

    return-object p0
.end method

.method public static start(Landroid/app/Activity;Ljava/lang/String;Ljava/lang/String;III)V
    .locals 9

    .line 60
    new-instance v0, Ljava/lang/Thread;

    new-instance v8, Lapp/youssef/adhkar/AyahVideo$1;

    move-object v1, v8

    move-object v2, p0

    move-object v3, p1

    move-object v4, p2

    move v5, p3

    move v6, p4

    move v7, p5

    invoke-direct/range {v1 .. v7}, Lapp/youssef/adhkar/AyahVideo$1;-><init>(Landroid/app/Activity;Ljava/lang/String;Ljava/lang/String;III)V

    invoke-direct {v0, v8}, Ljava/lang/Thread;-><init>(Ljava/lang/Runnable;)V

    const/4 p0, 0x4

    .line 66
    invoke-virtual {v0, p0}, Ljava/lang/Thread;->setPriority(I)V

    .line 67
    invoke-virtual {v0}, Ljava/lang/Thread;->start()V

    return-void
.end method

.method private static toast(Landroid/app/Activity;Ljava/lang/String;)V
    .locals 1

    const/4 v0, 0x0

    .line 247
    :try_start_0
    invoke-static {p0, p1, v0}, Landroid/widget/Toast;->makeText(Landroid/content/Context;Ljava/lang/CharSequence;I)Landroid/widget/Toast;

    move-result-object p0

    invoke-virtual {p0}, Landroid/widget/Toast;->show()V
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    :catch_0
    return-void
.end method

.method private static wordAt([J[JJ)I
    .locals 6

    const/4 v0, -0x1

    if-nez p0, :cond_0

    return v0

    :cond_0
    const/4 v1, 0x0

    .line 901
    :goto_0
    array-length v2, p0

    if-ge v1, v2, :cond_3

    .line 902
    aget-wide v2, p0, v1

    const-wide/16 v4, 0x0

    cmp-long v4, v2, v4

    if-gez v4, :cond_1

    goto :goto_1

    :cond_1
    cmp-long v2, p2, v2

    if-ltz v2, :cond_2

    .line 903
    aget-wide v2, p1, v1

    cmp-long v2, p2, v2

    if-gez v2, :cond_2

    return v1

    :cond_2
    :goto_1
    add-int/lit8 v1, v1, 0x1

    goto :goto_0

    :cond_3
    return v0
.end method
