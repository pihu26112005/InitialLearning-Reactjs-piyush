/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable no-unused-vars */
import React, { useEffect, useState } from 'react'
import './board.css'
import { useInterval } from '../../../Snake-Game-Reverse-LL-Tutorial-master/src/lib/utils';

class Node {
    constructor(data) {
        this.value = data;
        this.next = null;
    }
}

class SinglyLinkedList {
    constructor(data) {
        this.head = new Node(data);
        this.tail = this.head;
    }
}

const createArr = () => {
    let c = 1;
    let arr = [];
    for (let i = 0; i < 10; i++) {
        let temp = [];
        for (let j = 0; j < 10; j++) {
            temp.push(c);
            c++;
        }
        arr.push(temp);
    }
    return arr;
}

const Board = () => {
    const Direction = {
        UP: 'UP',
        RIGHT: 'RIGHT',
        DOWN: 'DOWN',
        LEFT: 'LEFT',
      };
    const reverseDirection = {
        'UP': 'DOWN',
        'RIGHT': 'LEFT',
        'DOWN': 'UP',
        'LEFT': 'RIGHT',
      };
    const [board, setboard] = useState(createArr());
    const [snake, setSnake] = useState(new SinglyLinkedList({
        row:4,
        col:3,
        cell:44,
        direction: Direction.RIGHT,
    }));
    const [snakecell, setSnakecell] = useState(new Set([44]));
    const [foodCell, setFoodCell] = useState(49);
    const [foodShouldReverseDirection, setFoodShouldReverseDirection] = useState(false);
    const [direction, setDirection] = useState(Direction.RIGHT);
    
    const getCoordsInDirection = (coords, direction) => {
        if (direction === Direction.UP) {
          return {
            row: coords.row - 1,
            col: coords.col,
            cell: board[coords.row - 1][coords.col],
            direction: Direction.UP,
          };
        }
        if (direction === Direction.RIGHT) {
          return {
            row: coords.row,
            col: coords.col + 1,
            cell: board[coords.row][coords.col + 1],
            direction: Direction.RIGHT,
          };
        }
        if (direction === Direction.DOWN) {
          return {
            row: coords.row + 1,
            col: coords.col,
            cell: board[coords.row + 1][coords.col],
            direction: Direction.DOWN,
          };
        }
        if (direction === Direction.LEFT) {
          return {
            row: coords.row,
            col: coords.col - 1,
            cell: board[coords.row][coords.col - 1],
            direction: Direction.LEFT,
          };
        }
      };

    // const growSnake = (newSnakeCells) => {}

    // const moveSnake = () => {
    //     const newHeadCoords = getCoordsInDirection(snake.head.value, direction);
    //     const newHead = new Node(newHeadCoords);
    //     const currentHead = snake.head;
    //     snake.head = newHead;
    //     currentHead.next = newHead;

    //     const newSnakeCells = new Set(snakecell);
    //     newSnakeCells.add(newHeadCoords.cell);
    //     newSnakeCells.delete(snake.tail.value.cell);
    //     setSnakecell(newSnakeCells);
    //     // console.log(newSnakeCells)

    //     snake.tail = snake.tail.next;
    //     if (snake.tail === null) snake.tail = snake.head;

    //     const foodConsumed = newHeadCoords.cell === foodCell;
    //     if (foodConsumed) {
    //         growSnake(newSnakeCells);
    //         setFoodCell(Math.floor(Math.random() * 100) + 1);
    //     }
    //   }

    const gameOver = () => {
        // alert('Game Over');
        window.location.reload();
    }

    const moveSnake = () => {
        const newHeadCoords = getCoordsInDirection(snake.head.value, direction);

        if(snakecell.has(newHeadCoords.cell)) {
            gameOver();
            return;
        }

        const newHead = new Node(newHeadCoords);
        const currentHead = snake.head;
        snake.head = newHead;
        currentHead.next = newHead;

        const newSnakeCells = new Set(snakecell);
        newSnakeCells.add(newHeadCoords.cell);
        
        const foodConsumed = newHeadCoords.cell === foodCell;
        if (!foodConsumed) {
            newSnakeCells.delete(snake.tail.value.cell);
            snake.tail = snake.tail.next;
            if (snake.tail === null) snake.tail = snake.head;   
        }
        else
        {
        setFoodCell(Math.floor(Math.random() * 100) + 1);
        }

        setSnakecell(newSnakeCells);
      }
      
    useInterval(() => {
        moveSnake();
      }, 500);

    const getdeirection = (key) => {
        switch (key) {
            case 'ArrowUp':
                return Direction.UP;
            case 'ArrowRight':
                return Direction.RIGHT;
            case 'ArrowDown':
                return Direction.DOWN;
            case 'ArrowLeft':
                return Direction.LEFT;
            default:
                return null;
        }
    }

    const handleKeydown = async (e) => {
        const newdirection = getdeirection(e.key);
        if (newdirection) {
            if(newdirection === reverseDirection[direction]) setDirection(direction);
            else setDirection(newdirection);
        } 
    }

    useEffect(() => {
        window.addEventListener('keydown', e => {
          handleKeydown(e);
        });
      }, []);

    const getCellClassName = (
        cellValue,
        foodCell,
        foodShouldReverseDirection,
        snakeCells,
    ) => {
        let className = 'cell';
        if (cellValue === foodCell) {
            if (foodShouldReverseDirection) {
                className = 'cell cell-purple';
            } else {
                className = 'cell cell-red';
            }
        }
        if (snakeCells.has(cellValue)) className = 'cell cell-green';

        return className;
    };


    return (
       <>
         <div className='board'>
            {
                board.map((row, i) => (
                    <div key={i} className='row'>
                        {
                            row.map((cell, j) => {
                                const className = getCellClassName(
                                cell,
                                foodCell,
                                foodShouldReverseDirection,
                                snakecell,
                            );
                            return <div key={j} className={className}></div>
                            })
            }
                    </div>
                ))
            }
        </div>
        <div>
            <h1>Score: {snakecell.size-1}</h1>
        </div>
       </>
    )


};

export default Board