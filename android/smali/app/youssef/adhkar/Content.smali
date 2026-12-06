.class public final Lapp/youssef/adhkar/Content;
.super Ljava/lang/Object;
.source "Content.java"


# static fields
.field public static final ADHKAR_EVENING:Ljava/lang/String; = "\u0648\u0642\u062a \u0623\u0630\u0643\u0627\u0631 \u0627\u0644\u0645\u0633\u0627\u0621. \u0645\u0646 \u0642\u0627\u0644\u0647\u0627 \u062d\u064a\u0646 \u064a\u0645\u0633\u064a \u0623\u064f\u062c\u064a\u0631 \u0645\u0646 \u0627\u0644\u062c\u0646 \u062d\u062a\u0649 \u064a\u0635\u0628\u062d. 21 \u0630\u0643\u0631\u064b\u0627."

.field public static final ADHKAR_MORNING:Ljava/lang/String; = "\u0648\u0642\u062a \u0623\u0630\u0643\u0627\u0631 \u0627\u0644\u0635\u0628\u0627\u062d. \u0627\u0628\u062f\u0623 \u0628\u0622\u064a\u0629 \u0627\u0644\u0643\u0631\u0633\u064a \u062b\u0645 \u0627\u0644\u0645\u0639\u0648\u0630\u0627\u062a \u062b\u0644\u0627\u062b\u064b\u0627. 23 \u0630\u0643\u0631\u064b\u0627 \u0641\u064a \u0627\u0646\u062a\u0638\u0627\u0631\u0643."

.field public static final ADHKAR_SLEEP:Ljava/lang/String; = "\u0623\u0630\u0643\u0627\u0631 \u0627\u0644\u0646\u0648\u0645: \u0627\u062c\u0645\u0639 \u0643\u0641\u064a\u0643 \u0648\u0627\u0646\u0641\u062b \u0641\u064a\u0647\u0645\u0627 \u0648\u0627\u0642\u0631\u0623 \u0627\u0644\u0625\u062e\u0644\u0627\u0635 \u0648\u0627\u0644\u0641\u0644\u0642 \u0648\u0627\u0644\u0646\u0627\u0633\u060c \u062b\u0645 \u0627\u0645\u0633\u062d \u0628\u0647\u0645\u0627 \u062c\u0633\u062f\u0643 \u062b\u0644\u0627\u062b\u064b\u0627."

.field public static final HOURLY:[Ljava/lang/String;

.field public static final WIRD:Ljava/lang/String; = "\u0648\u0631\u062f \u0627\u0644\u0642\u0631\u0622\u0646 \u0627\u0644\u064a\u0648\u0645 15 \u0635\u0641\u062d\u0629. \u0627\u0641\u062a\u062d \u0627\u0644\u0645\u0635\u062d\u0641 \u0648\u0627\u0642\u0631\u0623 \u0648\u0631\u062f\u0643\u060c \u0648\u0635\u0641\u062d\u0629 \u062d\u0641\u0638\u0643 \u0645\u0646 \u062c\u0632\u0621 \u0639\u0645\u0651."

.field private static hadith:Lorg/json/JSONArray;

.field private static tips:Lorg/json/JSONArray;


# direct methods
.method static constructor <clinit>()V
    .locals 15

    const-string v0, "\u0635\u0644\u0650\u0651 \u0639\u0644\u0649 \u0627\u0644\u0646\u0628\u064a \ufdfa \u0639\u0634\u0631\u064b\u0627."

    const-string v1, "\u0648\u0642\u0641\u0629 \u0642\u0635\u064a\u0631\u0629: \u0631\u0627\u062c\u0639 \u0623\u0647\u0645 \u0623\u0648\u0644\u0648\u064a\u0629 \u0639\u0646\u062f\u0643 \u0627\u0644\u0622\u0646."

    const-string v2, "\u0627\u0633\u062a\u063a\u0641\u0631 \u0627\u0644\u0644\u0647 \u062b\u0644\u0627\u062b\u064b\u0627\u060c \u0648\u0627\u0628\u062f\u0623 \u0645\u0646 \u062c\u062f\u064a\u062f."

    const-string v3, "\u0633\u0628\u062d\u0627\u0646 \u0627\u0644\u0644\u0647 \u0648\u0628\u062d\u0645\u062f\u0647\u060c \u0633\u0628\u062d\u0627\u0646 \u0627\u0644\u0644\u0647 \u0627\u0644\u0639\u0638\u064a\u0645."

    const-string v4, "\u0627\u0642\u0631\u0623 \u0635\u0641\u062d\u0629 \u0648\u0627\u062d\u062f\u0629 \u0645\u0646 \u0648\u0631\u062f\u0643."

    const-string v5, "\u0644\u0627 \u0625\u0644\u0647 \u0625\u0644\u0627 \u0627\u0644\u0644\u0647 \u0648\u062d\u062f\u0647 \u0644\u0627 \u0634\u0631\u064a\u0643 \u0644\u0647\u060c \u0644\u0647 \u0627\u0644\u0645\u0644\u0643 \u0648\u0644\u0647 \u0627\u0644\u062d\u0645\u062f."

    const-string v6, "\u0627\u0634\u0631\u0628 \u0645\u0627\u0621\u060c \u0648\u0627\u0641\u0631\u062f \u0638\u0647\u0631\u0643 \u062f\u0642\u064a\u0642\u0629."

    const-string v7, "\u0623\u0639\u0637\u0650 \u062e\u0645\u0633 \u062f\u0642\u0627\u0626\u0642 \u0644\u0645\u0631\u0627\u062c\u0639\u0629 \u0635\u0641\u062d\u0629 \u062d\u0641\u0638\u0643."

    const-string v8, "\u0627\u0644\u0644\u0647\u0645 \u0635\u0644\u0650\u0651 \u0648\u0633\u0644\u0650\u0651\u0645 \u0639\u0644\u0649 \u0646\u0628\u064a\u0646\u0627 \u0645\u062d\u0645\u062f."

    const-string v9, "\u0642\u0641 \u0648\u0642\u0641\u0629 \u0635\u062f\u0642: \u0647\u0644 \u0639\u0645\u0644\u0643 \u0627\u0644\u062d\u0627\u0644\u064a \u064a\u062e\u062f\u0645 \u0647\u062f\u0641\u0643\u061f"

    const-string v10, "\u0623\u0633\u062a\u063a\u0641\u0631 \u0627\u0644\u0644\u0647 \u0627\u0644\u0639\u0638\u064a\u0645 \u0648\u0623\u062a\u0648\u0628 \u0625\u0644\u064a\u0647."

    const-string v11, "\u0642\u0644: \u0644\u0627 \u062d\u0648\u0644 \u0648\u0644\u0627 \u0642\u0648\u0629 \u0625\u0644\u0627 \u0628\u0627\u0644\u0644\u0647."

    const-string v12, "\u0627\u0641\u062a\u062d \u0627\u0644\u0645\u0635\u062d\u0641 \u0648\u0627\u0642\u0631\u0623 \u0622\u064a\u062a\u064a\u0646."

    const-string v13, "\u0633\u0628\u062d\u0627\u0646 \u0627\u0644\u0644\u0647\u060c \u0648\u0627\u0644\u062d\u0645\u062f \u0644\u0644\u0647\u060c \u0648\u0644\u0627 \u0625\u0644\u0647 \u0625\u0644\u0627 \u0627\u0644\u0644\u0647\u060c \u0648\u0627\u0644\u0644\u0647 \u0623\u0643\u0628\u0631."

    const-string v14, "\u0631\u0627\u062c\u0639 \u0635\u0641\u062d\u0629 \u0648\u0627\u062d\u062f\u0629 \u0645\u0646 \u0627\u0644\u0623\u0630\u0643\u0627\u0631 \u0642\u0628\u0644 \u0623\u0646 \u062a\u0643\u0645\u0644."

    .line 77
    filled-new-array/range {v0 .. v14}, [Ljava/lang/String;

    move-result-object v0

    sput-object v0, Lapp/youssef/adhkar/Content;->HOURLY:[Ljava/lang/String;

    return-void
.end method

.method private constructor <init>()V
    .locals 0

    .line 16
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    return-void
.end method

.method public static hadithCount(Landroid/content/Context;)I
    .locals 0

    .line 38
    invoke-static {p0}, Lapp/youssef/adhkar/Content;->load(Landroid/content/Context;)V

    sget-object p0, Lapp/youssef/adhkar/Content;->hadith:Lorg/json/JSONArray;

    invoke-virtual {p0}, Lorg/json/JSONArray;->length()I

    move-result p0

    return p0
.end method

.method public static hadithText(Landroid/content/Context;I)Ljava/lang/String;
    .locals 4

    .line 42
    invoke-static {p0}, Lapp/youssef/adhkar/Content;->load(Landroid/content/Context;)V

    .line 43
    sget-object p0, Lapp/youssef/adhkar/Content;->hadith:Lorg/json/JSONArray;

    invoke-virtual {p0}, Lorg/json/JSONArray;->length()I

    move-result p0

    const-string v0, ""

    if-nez p0, :cond_0

    return-object v0

    .line 45
    :cond_0
    :try_start_0
    sget-object p0, Lapp/youssef/adhkar/Content;->hadith:Lorg/json/JSONArray;

    invoke-virtual {p0}, Lorg/json/JSONArray;->length()I

    move-result v1

    rem-int/2addr p1, v1

    sget-object v1, Lapp/youssef/adhkar/Content;->hadith:Lorg/json/JSONArray;

    invoke-virtual {v1}, Lorg/json/JSONArray;->length()I

    move-result v1

    add-int/2addr p1, v1

    sget-object v1, Lapp/youssef/adhkar/Content;->hadith:Lorg/json/JSONArray;

    invoke-virtual {v1}, Lorg/json/JSONArray;->length()I

    move-result v1

    rem-int/2addr p1, v1

    invoke-virtual {p0, p1}, Lorg/json/JSONArray;->getJSONObject(I)Lorg/json/JSONObject;

    move-result-object p0

    const-string p1, "text"

    .line 46
    invoke-virtual {p0, p1, v0}, Lorg/json/JSONObject;->optString(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    move-result-object p1

    const-string v1, "ref"

    .line 47
    invoke-virtual {p0, v1, v0}, Lorg/json/JSONObject;->optString(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    move-result-object v1

    const-string v2, "sharh"

    .line 48
    invoke-virtual {p0, v2, v0}, Lorg/json/JSONObject;->optString(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    move-result-object p0

    .line 49
    invoke-virtual {p0}, Ljava/lang/String;->length()I

    move-result v2

    const/16 v3, 0xdc

    if-le v2, v3, :cond_1

    const/4 v2, 0x0

    invoke-virtual {p0, v2, v3}, Ljava/lang/String;->substring(II)Ljava/lang/String;

    move-result-object p0

    invoke-virtual {p0}, Ljava/lang/String;->trim()Ljava/lang/String;

    move-result-object p0

    new-instance v2, Ljava/lang/StringBuilder;

    invoke-direct {v2}, Ljava/lang/StringBuilder;-><init>()V

    invoke-virtual {v2, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    const-string p0, "\u2026"

    invoke-virtual {v2, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    invoke-virtual {v2}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    move-result-object p0

    .line 50
    :cond_1
    new-instance v2, Ljava/lang/StringBuilder;

    invoke-direct {v2, p1}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 51
    invoke-virtual {v1}, Ljava/lang/String;->isEmpty()Z

    move-result p1

    if-nez p1, :cond_2

    const-string p1, "\n\n"

    invoke-virtual {v2, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    invoke-virtual {v2, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 52
    :cond_2
    invoke-virtual {p0}, Ljava/lang/String;->isEmpty()Z

    move-result p1

    if-nez p1, :cond_3

    const-string p1, "\n\n\u0627\u0644\u0634\u0631\u062d: "

    invoke-virtual {v2, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    invoke-virtual {v2, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 53
    :cond_3
    invoke-virtual {v2}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    move-result-object p0
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    return-object p0

    :catch_0
    return-object v0
.end method

.method private static declared-synchronized load(Landroid/content/Context;)V
    .locals 3

    const-class v0, Lapp/youssef/adhkar/Content;

    monitor-enter v0

    .line 33
    :try_start_0
    sget-object v1, Lapp/youssef/adhkar/Content;->hadith:Lorg/json/JSONArray;

    if-eqz v1, :cond_0

    sget-object v1, Lapp/youssef/adhkar/Content;->tips:Lorg/json/JSONArray;
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    if-eqz v1, :cond_0

    monitor-exit v0

    return-void

    .line 34
    :cond_0
    :try_start_1
    new-instance v1, Lorg/json/JSONArray;

    const-string v2, "data/hadith.json"

    invoke-static {p0, v2}, Lapp/youssef/adhkar/Content;->readAsset(Landroid/content/Context;Ljava/lang/String;)Ljava/lang/String;

    move-result-object v2

    invoke-direct {v1, v2}, Lorg/json/JSONArray;-><init>(Ljava/lang/String;)V

    sput-object v1, Lapp/youssef/adhkar/Content;->hadith:Lorg/json/JSONArray;
    :try_end_1
    .catch Ljava/lang/Exception; {:try_start_1 .. :try_end_1} :catch_0
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    goto :goto_0

    :catch_0
    :try_start_2
    new-instance v1, Lorg/json/JSONArray;

    invoke-direct {v1}, Lorg/json/JSONArray;-><init>()V

    sput-object v1, Lapp/youssef/adhkar/Content;->hadith:Lorg/json/JSONArray;
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_0

    .line 35
    :goto_0
    :try_start_3
    new-instance v1, Lorg/json/JSONArray;

    const-string v2, "data/tips.json"

    invoke-static {p0, v2}, Lapp/youssef/adhkar/Content;->readAsset(Landroid/content/Context;Ljava/lang/String;)Ljava/lang/String;

    move-result-object p0

    invoke-direct {v1, p0}, Lorg/json/JSONArray;-><init>(Ljava/lang/String;)V

    sput-object v1, Lapp/youssef/adhkar/Content;->tips:Lorg/json/JSONArray;
    :try_end_3
    .catch Ljava/lang/Exception; {:try_start_3 .. :try_end_3} :catch_1
    .catchall {:try_start_3 .. :try_end_3} :catchall_0

    goto :goto_1

    :catch_1
    :try_start_4
    new-instance p0, Lorg/json/JSONArray;

    invoke-direct {p0}, Lorg/json/JSONArray;-><init>()V

    sput-object p0, Lapp/youssef/adhkar/Content;->tips:Lorg/json/JSONArray;
    :try_end_4
    .catchall {:try_start_4 .. :try_end_4} :catchall_0

    .line 36
    :goto_1
    monitor-exit v0

    return-void

    :catchall_0
    move-exception p0

    monitor-exit v0

    throw p0
.end method

.method private static readAsset(Landroid/content/Context;Ljava/lang/String;)Ljava/lang/String;
    .locals 3

    .line 20
    :try_start_0
    invoke-virtual {p0}, Landroid/content/Context;->getAssets()Landroid/content/res/AssetManager;

    move-result-object p0

    invoke-virtual {p0, p1}, Landroid/content/res/AssetManager;->open(Ljava/lang/String;)Ljava/io/InputStream;

    move-result-object p0

    .line 21
    new-instance p1, Ljava/io/ByteArrayOutputStream;

    invoke-direct {p1}, Ljava/io/ByteArrayOutputStream;-><init>()V

    const/16 v0, 0x2000

    new-array v0, v0, [B

    .line 24
    :goto_0
    invoke-virtual {p0, v0}, Ljava/io/InputStream;->read([B)I

    move-result v1

    if-lez v1, :cond_0

    const/4 v2, 0x0

    invoke-virtual {p1, v0, v2, v1}, Ljava/io/ByteArrayOutputStream;->write([BII)V

    goto :goto_0

    .line 25
    :cond_0
    invoke-virtual {p0}, Ljava/io/InputStream;->close()V

    .line 26
    new-instance p0, Ljava/lang/String;

    invoke-virtual {p1}, Ljava/io/ByteArrayOutputStream;->toByteArray()[B

    move-result-object p1

    const-string v0, "UTF-8"

    invoke-direct {p0, p1, v0}, Ljava/lang/String;-><init>([BLjava/lang/String;)V
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    return-object p0

    :catch_0
    const-string p0, "[]"

    return-object p0
.end method

.method public static tipCount(Landroid/content/Context;)I
    .locals 0

    .line 39
    invoke-static {p0}, Lapp/youssef/adhkar/Content;->load(Landroid/content/Context;)V

    sget-object p0, Lapp/youssef/adhkar/Content;->tips:Lorg/json/JSONArray;

    invoke-virtual {p0}, Lorg/json/JSONArray;->length()I

    move-result p0

    return p0
.end method

.method public static tipText(Landroid/content/Context;I)Ljava/lang/String;
    .locals 2

    .line 58
    invoke-static {p0}, Lapp/youssef/adhkar/Content;->load(Landroid/content/Context;)V

    .line 59
    sget-object p0, Lapp/youssef/adhkar/Content;->tips:Lorg/json/JSONArray;

    invoke-virtual {p0}, Lorg/json/JSONArray;->length()I

    move-result p0

    const-string v0, ""

    if-nez p0, :cond_0

    return-object v0

    .line 61
    :cond_0
    :try_start_0
    sget-object p0, Lapp/youssef/adhkar/Content;->tips:Lorg/json/JSONArray;

    invoke-virtual {p0}, Lorg/json/JSONArray;->length()I

    move-result v1

    rem-int/2addr p1, v1

    sget-object v1, Lapp/youssef/adhkar/Content;->tips:Lorg/json/JSONArray;

    invoke-virtual {v1}, Lorg/json/JSONArray;->length()I

    move-result v1

    add-int/2addr p1, v1

    sget-object v1, Lapp/youssef/adhkar/Content;->tips:Lorg/json/JSONArray;

    invoke-virtual {v1}, Lorg/json/JSONArray;->length()I

    move-result v1

    rem-int/2addr p1, v1

    invoke-virtual {p0, p1}, Lorg/json/JSONArray;->getJSONObject(I)Lorg/json/JSONObject;

    move-result-object p0

    const-string p1, "text"

    .line 62
    invoke-virtual {p0, p1, v0}, Lorg/json/JSONObject;->optString(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    move-result-object p0
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    return-object p0

    :catch_0
    return-object v0
.end method
