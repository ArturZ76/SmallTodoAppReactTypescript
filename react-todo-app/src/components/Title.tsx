type TitleProps = {
    title: string;
}

export default function Title({ title }: TitleProps ) {
    return (
        <>
            <h1 className="text-[120px] font-bold text-black/5 uppercase absolute left-1/2 -translate-x-1/2 tracking-widest">
                {title}
            </h1>
        </>

    )
}
