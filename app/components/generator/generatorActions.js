import CustomizerButton from "@/app/components/customizerButton";
import GenerateNewButton from "@/app/components/generateNewButton";
import RecentSchemeRecorder from "@/app/components/recentSchemeRecorder";
import ShareButton from "@/app/components/shareButton";

export default function GeneratorActions({
    createAction,
    noun,
    variant,
    painterPath,
    basePath,
    copy,
    group,
    generatorKey,
    band,
    displayName,
}) {
    return (
        <>
            <RecentSchemeRecorder
                generatorKey={generatorKey}
                band={band}
                variant={variant}
                classification={copy?.classification ?? ""}
                group={group}
                basePath={basePath}
            />

            <div className="hidden sm:grid grid-cols-2 gap-4">
                <div className="col-span-2">
                    <GenerateNewButton
                        action={createAction}
                        noun={noun}
                        label={copy?.generateLabel ?? `Generate New ${variant}`}
                    />
                </div>

                <div className="w-full">
                    <CustomizerButton
                        painterPath={painterPath}
                        noun={noun}
                        label={copy?.customizeLabel ?? "Customize"}
                    />
                </div>

                <div className="w-full">
                    <ShareButton
                        basePath={basePath}
                        noun={noun}
                        slug={band?.slug}
                        title={displayName}
                    />
                </div>
            </div>

            <div className="grid grid-cols-3 gap-2 sm:hidden">
                <GenerateNewButton
                    action={createAction}
                    noun={noun}
                    label="Generate"
                />

                <CustomizerButton
                    painterPath={painterPath}
                    noun={noun}
                    label="Customize"
                />

                <ShareButton
                    basePath={basePath}
                    noun={noun}
                    slug={band?.slug}
                    title={displayName}
                />
            </div>
        </>
    );
}