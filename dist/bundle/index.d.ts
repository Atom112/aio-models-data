import { z } from 'zod';

declare const ModalitySchema: z.ZodEnum<{
    text: "text";
    image: "image";
    audio: "audio";
    video: "video";
    pdf: "pdf";
}>;
type Modality = z.infer<typeof ModalitySchema>;
declare const CapabilitySchema: z.ZodEnum<{
    tools: "tools";
    vision: "vision";
    reasoning: "reasoning";
    streaming: "streaming";
    json_mode: "json_mode";
    system_prompt: "system_prompt";
    temperature: "temperature";
    attachment: "attachment";
    structured_output: "structured_output";
    open_weights: "open_weights";
}>;
type Capability = z.infer<typeof CapabilitySchema>;
declare const PricingSchema: z.ZodObject<{
    input: z.ZodNumber;
    output: z.ZodNumber;
    cacheRead: z.ZodOptional<z.ZodNumber>;
    cacheWrite: z.ZodOptional<z.ZodNumber>;
    inputAudio: z.ZodOptional<z.ZodNumber>;
    currency: z.ZodDefault<z.ZodLiteral<"USD">>;
    per: z.ZodDefault<z.ZodLiteral<1000000>>;
    tiers: z.ZodOptional<z.ZodArray<z.ZodObject<{
        input: z.ZodNumber;
        output: z.ZodNumber;
        contextThreshold: z.ZodNumber;
    }, z.core.$strip>>>;
    contextOverThreshold: z.ZodOptional<z.ZodObject<{
        input: z.ZodNumber;
        output: z.ZodNumber;
        contextThreshold: z.ZodNumber;
    }, z.core.$strip>>;
}, z.core.$strip>;
type Pricing = z.infer<typeof PricingSchema>;
declare const ModelMetaSchema: z.ZodObject<{
    id: z.ZodString;
    provider: z.ZodString;
    providerName: z.ZodString;
    displayName: z.ZodString;
    family: z.ZodNullable<z.ZodString>;
    releaseDate: z.ZodNullable<z.ZodString>;
    lastUpdated: z.ZodNullable<z.ZodString>;
    knowledgeCutoff: z.ZodNullable<z.ZodString>;
    contextWindow: z.ZodNumber;
    maxOutputTokens: z.ZodNullable<z.ZodNumber>;
    capabilities: z.ZodObject<{
        tools: z.ZodDefault<z.ZodBoolean>;
        vision: z.ZodDefault<z.ZodBoolean>;
        reasoning: z.ZodDefault<z.ZodBoolean>;
        streaming: z.ZodDefault<z.ZodBoolean>;
        json_mode: z.ZodDefault<z.ZodBoolean>;
        system_prompt: z.ZodDefault<z.ZodBoolean>;
        temperature: z.ZodDefault<z.ZodBoolean>;
        attachment: z.ZodDefault<z.ZodBoolean>;
        structured_output: z.ZodDefault<z.ZodBoolean>;
        open_weights: z.ZodDefault<z.ZodBoolean>;
    }, z.core.$strip>;
    modalities: z.ZodObject<{
        input: z.ZodArray<z.ZodEnum<{
            text: "text";
            image: "image";
            audio: "audio";
            video: "video";
            pdf: "pdf";
        }>>;
        output: z.ZodArray<z.ZodEnum<{
            text: "text";
            image: "image";
            audio: "audio";
            video: "video";
            pdf: "pdf";
        }>>;
    }, z.core.$strip>;
    pricing: z.ZodNullable<z.ZodObject<{
        input: z.ZodNumber;
        output: z.ZodNumber;
        cacheRead: z.ZodOptional<z.ZodNumber>;
        cacheWrite: z.ZodOptional<z.ZodNumber>;
        inputAudio: z.ZodOptional<z.ZodNumber>;
        currency: z.ZodDefault<z.ZodLiteral<"USD">>;
        per: z.ZodDefault<z.ZodLiteral<1000000>>;
        tiers: z.ZodOptional<z.ZodArray<z.ZodObject<{
            input: z.ZodNumber;
            output: z.ZodNumber;
            contextThreshold: z.ZodNumber;
        }, z.core.$strip>>>;
        contextOverThreshold: z.ZodOptional<z.ZodObject<{
            input: z.ZodNumber;
            output: z.ZodNumber;
            contextThreshold: z.ZodNumber;
        }, z.core.$strip>>;
    }, z.core.$strip>>;
    status: z.ZodDefault<z.ZodEnum<{
        active: "active";
        deprecated: "deprecated";
        preview: "preview";
        experimental: "experimental";
        beta: "beta";
        alpha: "alpha";
        unlisted: "unlisted";
    }>>;
    deprecationDate: z.ZodNullable<z.ZodString>;
    replacedBy: z.ZodNullable<z.ZodString>;
    aliases: z.ZodDefault<z.ZodArray<z.ZodString>>;
    isAggregator: z.ZodDefault<z.ZodBoolean>;
    sources: z.ZodDefault<z.ZodArray<z.ZodString>>;
}, z.core.$strip>;
type ModelMeta = z.infer<typeof ModelMetaSchema>;
declare const ProviderMetaSchema: z.ZodObject<{
    id: z.ZodString;
    name: z.ZodString;
    env: z.ZodDefault<z.ZodArray<z.ZodString>>;
    npm: z.ZodNullable<z.ZodString>;
    api: z.ZodNullable<z.ZodString>;
    doc: z.ZodNullable<z.ZodString>;
    modelCount: z.ZodNumber;
    isAggregator: z.ZodBoolean;
}, z.core.$strip>;
type ProviderMeta = z.infer<typeof ProviderMetaSchema>;
declare const CatalogSchema: z.ZodObject<{
    version: z.ZodString;
    generatedAt: z.ZodString;
    source: z.ZodString;
    providerCount: z.ZodNumber;
    modelCount: z.ZodNumber;
    providers: z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        name: z.ZodString;
        env: z.ZodDefault<z.ZodArray<z.ZodString>>;
        npm: z.ZodNullable<z.ZodString>;
        api: z.ZodNullable<z.ZodString>;
        doc: z.ZodNullable<z.ZodString>;
        modelCount: z.ZodNumber;
        isAggregator: z.ZodBoolean;
    }, z.core.$strip>>;
    models: z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        provider: z.ZodString;
        providerName: z.ZodString;
        displayName: z.ZodString;
        family: z.ZodNullable<z.ZodString>;
        releaseDate: z.ZodNullable<z.ZodString>;
        lastUpdated: z.ZodNullable<z.ZodString>;
        knowledgeCutoff: z.ZodNullable<z.ZodString>;
        contextWindow: z.ZodNumber;
        maxOutputTokens: z.ZodNullable<z.ZodNumber>;
        capabilities: z.ZodObject<{
            tools: z.ZodDefault<z.ZodBoolean>;
            vision: z.ZodDefault<z.ZodBoolean>;
            reasoning: z.ZodDefault<z.ZodBoolean>;
            streaming: z.ZodDefault<z.ZodBoolean>;
            json_mode: z.ZodDefault<z.ZodBoolean>;
            system_prompt: z.ZodDefault<z.ZodBoolean>;
            temperature: z.ZodDefault<z.ZodBoolean>;
            attachment: z.ZodDefault<z.ZodBoolean>;
            structured_output: z.ZodDefault<z.ZodBoolean>;
            open_weights: z.ZodDefault<z.ZodBoolean>;
        }, z.core.$strip>;
        modalities: z.ZodObject<{
            input: z.ZodArray<z.ZodEnum<{
                text: "text";
                image: "image";
                audio: "audio";
                video: "video";
                pdf: "pdf";
            }>>;
            output: z.ZodArray<z.ZodEnum<{
                text: "text";
                image: "image";
                audio: "audio";
                video: "video";
                pdf: "pdf";
            }>>;
        }, z.core.$strip>;
        pricing: z.ZodNullable<z.ZodObject<{
            input: z.ZodNumber;
            output: z.ZodNumber;
            cacheRead: z.ZodOptional<z.ZodNumber>;
            cacheWrite: z.ZodOptional<z.ZodNumber>;
            inputAudio: z.ZodOptional<z.ZodNumber>;
            currency: z.ZodDefault<z.ZodLiteral<"USD">>;
            per: z.ZodDefault<z.ZodLiteral<1000000>>;
            tiers: z.ZodOptional<z.ZodArray<z.ZodObject<{
                input: z.ZodNumber;
                output: z.ZodNumber;
                contextThreshold: z.ZodNumber;
            }, z.core.$strip>>>;
            contextOverThreshold: z.ZodOptional<z.ZodObject<{
                input: z.ZodNumber;
                output: z.ZodNumber;
                contextThreshold: z.ZodNumber;
            }, z.core.$strip>>;
        }, z.core.$strip>>;
        status: z.ZodDefault<z.ZodEnum<{
            active: "active";
            deprecated: "deprecated";
            preview: "preview";
            experimental: "experimental";
            beta: "beta";
            alpha: "alpha";
            unlisted: "unlisted";
        }>>;
        deprecationDate: z.ZodNullable<z.ZodString>;
        replacedBy: z.ZodNullable<z.ZodString>;
        aliases: z.ZodDefault<z.ZodArray<z.ZodString>>;
        isAggregator: z.ZodDefault<z.ZodBoolean>;
        sources: z.ZodDefault<z.ZodArray<z.ZodString>>;
    }, z.core.$strip>>;
}, z.core.$strip>;
type Catalog = z.infer<typeof CatalogSchema>;

interface NormalizeResult {
    models: ModelMeta[];
    providers: ProviderMeta[];
}
declare function normalizeModelsDev(raw: unknown): NormalizeResult;

declare const OverridesFileSchema: z.ZodObject<{
    comments: z.ZodOptional<z.ZodString>;
    deprecations: z.ZodDefault<z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        provider: z.ZodString;
        status: z.ZodOptional<z.ZodEnum<{
            active: "active";
            deprecated: "deprecated";
            preview: "preview";
            experimental: "experimental";
            beta: "beta";
            alpha: "alpha";
            unlisted: "unlisted";
        }>>;
        deprecationDate: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        replacedBy: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        aliases: z.ZodOptional<z.ZodArray<z.ZodString>>;
        displayName: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>>>;
    extraAliases: z.ZodDefault<z.ZodRecord<z.ZodString, z.ZodRecord<z.ZodString, z.ZodArray<z.ZodString>>>>;
}, z.core.$strip>;
type OverridesFile = z.infer<typeof OverridesFileSchema>;
declare function loadOverrides(path?: string): Promise<OverridesFile>;
declare function applyOverrides(models: ModelMeta[], ov: OverridesFile): ModelMeta[];

export { type Capability, CapabilitySchema, type Catalog, CatalogSchema, type Modality, ModalitySchema, type ModelMeta, ModelMetaSchema, type OverridesFile, type Pricing, PricingSchema, type ProviderMeta, ProviderMetaSchema, applyOverrides, loadOverrides, normalizeModelsDev };
