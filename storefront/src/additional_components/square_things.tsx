type SquareThingProps = {
    width: string;
    height: string;
};

export default function SquareThing({
    width,
    height
}: SquareThingProps) {

    return (
        <span
            className="block overflow-hidden"
            style={{
                width,
                height,
                backgroundImage: `repeating-linear-gradient(
                    to right,
                    transparent 0% 2%,
                    #cacaca 2% 3%,
                    transparent 3% 5%,
                    #e9e9e9 5% 5.8%,
                    transparent 5.8% 7.8%,
                    #e7e6e6 7.8% 8.3%
                )`,
                backgroundSize: "100% 90%",
                backgroundRepeat: "no-repeat"
            }}
            aria-hidden="true"
        />
    );
}