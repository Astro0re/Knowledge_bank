import './pages.css'

const point = [
    {head : 'Commitment' , 
    content : 'Grow you knowledge base past your current threshold.'
    },
    {head : 'Traceability' , 
    content : 'Keep track of interconnceted topics and how the work with each other.'
    },
    {head : 'Summarize' , 
    content : 'Summarize how much you know and how much there is to discover'
    }
]

const steps = [
    {num : 'Step 1',
    quote : 'Start from scratch',
    instructions : 'Do not be afraid to start from the begining to learn what you do not know'
    },
    {num : 'Step 2',
    quote : 'Make a Deposit',
    instructions : 'Deposit new facts/explaniations for topics that interest you'
    },
    {num : 'Step 3',
    quote : 'Withdraw any time you want',
    instructions : 'Withdraw(test) you knowledge with flash cards or quizzees '
    },
    {num : 'Step 4',
    quote : 'Review and track where you are',
    instructions : 'Get an overall view of what you have learnt'
    },
]

export function Home(){
    return(
        <>
            <h1>Grow your knowledge</h1>
            <h2>and store it for rainy days</h2>

            <div>
                {point.map((ele,index) => (
                    <div className="promo-card">
                        <h4 key={index}>{ele.head}</h4>
                        <p>{ele.content}</p>
                    </div>
                ))}
            </div>

            <div>
                <p>Take the first step toward growing your knowledge today.</p>
            </div>

            <div>
                <h2>Start your next steps now</h2>

                {steps.map((ele,index) =>(
                    <div key={index}>
                    <h3>{ele.num}</h3>
                    <h4>{ele.quote}</h4>
                    <p>{ele.instructions}</p>
                    </div>
                ))}
            </div>
        </>
    )
}