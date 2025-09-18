import React, { useState } from 'react';
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import InputGroup from 'react-bootstrap/InputGroup';
import Form from 'react-bootstrap/Form';

function Discount() {
  const [price, setPrice] = useState('');
  const [discount, setDiscount] = useState('');
  const [finalPrice, setFinalPrice] = useState(null);

  const handleCalculate = () => {
    if (!price || !discount) return;
    const result = price - (price * (discount / 100));
    setFinalPrice(result);
  };

  return (
    <div className="d-flex justify-content-center mt-5 ">
      <Card style={{ width: '400px' }} className='shadow-lg'>
        <Card.Body>
          <Card.Title className="text-center text-3xl">Discount Calculator</Card.Title>
          
         
          <InputGroup className="mb-3">
            <InputGroup.Text>$</InputGroup.Text>
            <Form.Control 
              type="number" 
              placeholder="Enter price"
              value={price}
              onChange={(event) => setPrice(event.target.value)}
            />
          </InputGroup>

         
          <InputGroup className="mb-3">
            <Form.Control 
              type="number" 
              placeholder="Enter discount %" 
              value={discount}
              onChange={(event) => setDiscount(event.target.value)}
            />
            <InputGroup.Text>%</InputGroup.Text>
          </InputGroup>

          <Button variant="dark" className="" onClick={handleCalculate}>
            Calculate
          </Button>

          {finalPrice !== null && (
            <div className="mt-3 text-center">
              <h5>Final Price: ${finalPrice}</h5>
            </div>
          )}
        </Card.Body>
      </Card>
    </div>
  );
}

export default Discount;
