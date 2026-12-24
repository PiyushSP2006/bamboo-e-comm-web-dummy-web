type RoundedThingProps = {
    width: string;
    height: string;
};

export default function RoundedThing({
    width,
    height
}: RoundedThingProps) {

    const roundWidths = [10, 8, 6, 4,3.7, 3,2,1.6];

    return (
        <div
            style={{ width, height }}
            className="flex flex-row bg-white"
        >
            {roundWidths.map((roundWidth, index) => (
                <div
                    key={index}
                    style={{ width: `${roundWidth}%` }}
                    className="h-full shrink-0 rounded-[50%]
                               bg-[#cacaca] ml-[4%]"
                />
            ))}
        </div>
    );
}