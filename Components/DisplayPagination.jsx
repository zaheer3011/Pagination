import React, { useEffect, useState } from 'react'

const Display = ({ img, id, name }) => {
    return (
        <div className='wrapper-img'>
            <h1>{id}</h1>
            <img src={img} alt={name} style={{ width: "300px" }} className='receipe-img' />
            <h4>{name}</h4>
        </div>
    )
}

const DisplayPagination = () => {

    const NUM_OF_DIGITS = 5;
    
    const [products, setProducts] = useState([]);
    const [inputText, setInputText] = useState("");
    const [inputArr, setInputArr] = useState(new Array(NUM_OF_DIGITS).fill(""))
    const [selectedIndex, setSelectedIndex] = useState(0);

    const totalProducts = products.length;
    const noOfPages = Math.ceil(products.length / NUM_OF_DIGITS);
    const start = selectedIndex * noOfPages;
    const end = start + noOfPages;


    const displayProducts = async () => {
        const data = await fetch(`https://dummyjson.com/recipes/search?q=${inputText}`);
        const json = await data.json();
        setProducts(json.recipes);
    }

    useEffect(() => {
        displayProducts()
    }, [inputText])

    const handlePrevBtn = () => {
        if(selectedIndex >= 0) {
            setSelectedIndex(selectedIndex - 1);
        }
    }

    const handleNextBtn = () => {
        if(selectedIndex < NUM_OF_DIGITS - 1) {
            setSelectedIndex(selectedIndex + 1);
        }
    }

    return (
    <>
        <div className="search-input">
            <input type="text" className='input-box' placeholder='Enter your products...' onChange={(e) => setInputText(e.target.value)} value={inputText} />
        </div>

        <div className='container'>
            {
                products.slice(start, end).map((p, index) => {
                    return <Display key={p.id} img={p.image} id={p.id} name={p.name} />
                })
            }
        </div>

        <div className="pagination">

            <div className="left-page-hero">
                <button onClick={() => handlePrevBtn()} disabled={selectedIndex === 0}>prev</button>
            </div>

            {
                inputArr.map((_, index) => {
                    return <button key={index} key={index} onClick={() => setSelectedIndex(index)} className={selectedIndex === index ? 'btn-bg btn' : 'btn'}>{index + 1}</button>
                })
            }

            <div className="right-page-hero">
                <button onClick={() => handleNextBtn()} disabled={selectedIndex === NUM_OF_DIGITS - 1}>Next</button>
            </div>
        </div>
    </>
  )
}

export default DisplayPagination
