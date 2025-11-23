export default function Header() {
    return (
        <section className="game-header flex flex-col items-center mb-6 max-sm:w-screen">
            <h1 className="game-heading w-3xl text-center text-[90px] font-bold font-(family-name:--heading-font) 
            text-(--heading-color) mb-2 leading-tight max-sm:mt-4 max-sm:text-5xl max-sm:w-full">
                Catch Me If You Can!
            </h1>
            <p className="game-subheading text-lg text-(--sub-color) font-(family-name:--sub-font)
            font-medium max-sm:text-sm max-sm:text-center max-sm:px-5 max-sm:mb-8">
                Looks like someone challenged you.. Catch Me if you Can! Catch the culprit before it escapes!
            </p>
            
        </section>
    )
}