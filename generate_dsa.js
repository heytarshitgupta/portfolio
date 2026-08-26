const fs = require('fs');

const content = `
"use client"

import { useState, useEffect, useRef, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms));

export default function DSASection() {
  const [activeTab, setActiveTab] = useState('Sorting')

  return (
    <section id="dsa" className="relative w-full bg-[#030712] pt-20 pb-12 px-4 md:px-8 flex flex-col items-center">
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#a78bfa] to-transparent opacity-50" />
      
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center w-full z-10"
      >
        <div className="font-mono text-accent-blue text-sm mb-4">
          {'// dsa & algorithms'}
        </div>
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
          Algorithms, Visualized
        </h2>
        <p className="text-[#94a3b8] text-[1rem]">
          Watch classic algorithms come alive — built from scratch
        </p>
      </motion.div>

      <div className="mt-8 flex flex-wrap justify-center gap-3 z-10">
        {['Sorting', 'Pathfinding', 'Data Structures'].map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={\`px-6 py-2 rounded-full font-medium transition-all duration-300 \${
              activeTab === tab 
                ? 'bg-[#38bdf826] border border-[#38bdf8] text-[#38bdf8]' 
                : 'text-[#94a3b8] border border-transparent hover:border-white/15'
            }\`}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="w-full max-w-[1200px] mt-10 z-10">
        {activeTab === 'Sorting' && <SortingVisualizer />}
        {activeTab === 'Pathfinding' && <PathfindingVisualizer />}
        {activeTab === 'Data Structures' && <DataStructuresVisualizer />}
      </div>
    </section>
  )
}

function SortingVisualizer() {
  const [array, setArray] = useState([]);
  const [selectedAlgo, setSelectedAlgo] = useState('Bubble Sort');
  const [isRunning, setIsRunning] = useState(false);
  const [speed, setSpeed] = useState(3);
  const [comparisons, setComparisons] = useState(0);
  const [swaps, setSwaps] = useState(0);

  const getDelay = () => {
    switch(speed) {
      case 1: return 400;
      case 2: return 200;
      case 3: return 80;
      case 4: return 30;
      case 5: return 5;
      default: return 80;
    }
  }

  const generateArray = useCallback(() => {
    if (isRunning) return;
    const newArr = Array.from({ length: 40 }, () => ({
      value: Math.floor(Math.random() * 95) + 5,
      state: 'default'
    }));
    setArray(newArr);
    setComparisons(0);
    setSwaps(0);
  }, [isRunning]);

  useEffect(() => {
    generateArray();
  }, [generateArray]);

  const updateState = async (arr) => {
    setArray([...arr]);
    await sleep(getDelay());
  }

  const getColor = (state) => {
    switch(state) {
      case 'comparing': return '#fb923c';
      case 'swapping': return '#ef4444';
      case 'sorted': return '#34d399';
      default: return '#38bdf8';
    }
  }

  // --- ALGORITHMS ---

  const runBubbleSort = async () => {
    let arr = [...array];
    let comps = 0;
    let swps = 0;
    for (let i = 0; i < arr.length; i++) {
      for (let j = 0; j < arr.length - i - 1; j++) {
        arr[j].state = 'comparing';
        arr[j+1].state = 'comparing';
        comps++;
        setComparisons(comps);
        await updateState(arr);

        if (arr[j].value > arr[j+1].value) {
          arr[j].state = 'swapping';
          arr[j+1].state = 'swapping';
          swps++;
          setSwaps(swps);
          await updateState(arr);

          let temp = arr[j];
          arr[j] = arr[j+1];
          arr[j+1] = temp;
          await updateState(arr);
        }
        arr[j].state = 'default';
        arr[j+1].state = 'default';
      }
      arr[arr.length - 1 - i].state = 'sorted';
    }
    await updateState(arr);
  }

  const runSelectionSort = async () => {
    let arr = [...array];
    let comps = 0;
    let swps = 0;
    for (let i = 0; i < arr.length; i++) {
      let minIdx = i;
      arr[minIdx].state = 'swapping'; // Highlight min
      for (let j = i + 1; j < arr.length; j++) {
        arr[j].state = 'comparing';
        comps++;
        setComparisons(comps);
        await updateState(arr);
        if (arr[j].value < arr[minIdx].value) {
          arr[minIdx].state = 'default';
          minIdx = j;
          arr[minIdx].state = 'swapping';
        } else {
          arr[j].state = 'default';
        }
      }
      if (minIdx !== i) {
        swps++;
        setSwaps(swps);
        let temp = arr[i];
        arr[i] = arr[minIdx];
        arr[minIdx] = temp;
      }
      arr[minIdx].state = 'default';
      arr[i].state = 'sorted';
      await updateState(arr);
    }
  }

  const runMergeSort = async () => {
    let arr = [...array];
    let comps = 0;
    let swps = 0;

    const merge = async (l, m, r) => {
      let n1 = m - l + 1;
      let n2 = r - m;
      let L = new Array(n1);
      let R = new Array(n2);
      for (let i = 0; i < n1; i++) L[i] = arr[l + i];
      for (let j = 0; j < n2; j++) R[j] = arr[m + 1 + j];

      let i = 0, j = 0, k = l;
      while (i < n1 && j < n2) {
        arr[k].state = 'comparing';
        comps++;
        setComparisons(comps);
        await updateState(arr);

        if (L[i].value <= R[j].value) {
          arr[k] = { ...L[i], state: 'swapping' };
          i++;
        } else {
          arr[k] = { ...R[j], state: 'swapping' };
          j++;
        }
        swps++;
        setSwaps(swps);
        await updateState(arr);
        arr[k].state = 'default';
        k++;
      }
      while (i < n1) {
        arr[k] = { ...L[i], state: 'swapping' };
        swps++;
        setSwaps(swps);
        await updateState(arr);
        arr[k].state = 'default';
        i++; k++;
      }
      while (j < n2) {
        arr[k] = { ...R[j], state: 'swapping' };
        swps++;
        setSwaps(swps);
        await updateState(arr);
        arr[k].state = 'default';
        j++; k++;
      }
    }

    const mergeSort = async (l, r) => {
      if (l >= r) return;
      let m = l + parseInt((r - l) / 2);
      await mergeSort(l, m);
      await mergeSort(m + 1, r);
      await merge(l, m, r);
    }

    await mergeSort(0, arr.length - 1);
    for(let i=0; i<arr.length; i++) {
      arr[i].state = 'sorted';
      if(i%3===0) await updateState(arr);
    }
    await updateState(arr);
  }

  const runQuickSort = async () => {
    let arr = [...array];
    let comps = 0;
    let swps = 0;

    const partition = async (low, high) => {
      let pivot = arr[high];
      pivot.state = 'swapping';
      let i = low - 1;
      for (let j = low; j <= high - 1; j++) {
        arr[j].state = 'comparing';
        comps++;
        setComparisons(comps);
        await updateState(arr);
        if (arr[j].value < pivot.value) {
          i++;
          let temp = arr[i];
          arr[i] = arr[j];
          arr[j] = temp;
          arr[i].state = 'swapping';
          swps++;
          setSwaps(swps);
          await updateState(arr);
          arr[i].state = 'default';
        }
        arr[j].state = 'default';
      }
      let temp = arr[i + 1];
      arr[i + 1] = arr[high];
      arr[high] = temp;
      swps++;
      setSwaps(swps);
      pivot.state = 'default';
      arr[i + 1].state = 'sorted';
      await updateState(arr);
      return i + 1;
    }

    const quickSort = async (low, high) => {
      if (low < high) {
        let pi = await partition(low, high);
        await quickSort(low, pi - 1);
        await quickSort(pi + 1, high);
      } else if (low === high && low >= 0 && low < arr.length) {
        arr[low].state = 'sorted';
        await updateState(arr);
      }
    }

    await quickSort(0, arr.length - 1);
    for(let i=0; i<arr.length; i++) arr[i].state = 'sorted';
    await updateState(arr);
  }

  const handleVisualize = async () => {
    if (isRunning) return;
    setIsRunning(true);
    let temp = [...array];
    for (let i=0; i<temp.length; i++) temp[i].state = 'default';
    setArray(temp);
    setComparisons(0);
    setSwaps(0);
    
    if (selectedAlgo === 'Bubble Sort') await runBubbleSort();
    else if (selectedAlgo === 'Selection Sort') await runSelectionSort();
    else if (selectedAlgo === 'Merge Sort') await runMergeSort();
    else if (selectedAlgo === 'Quick Sort') await runQuickSort();
    
    setIsRunning(false);
  }

  const timeComplexities = {
    'Bubble Sort': 'O(n²)',
    'Selection Sort': 'O(n²)',
    'Merge Sort': 'O(n log n)',
    'Quick Sort': 'O(n log n)'
  };

  return (
    <div className="flex flex-col gap-6 p-6 rounded-2xl bg-white/5 border border-white/10">
      
      {/* Controls */}
      <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
        <div className="flex flex-wrap gap-2">
          {['Bubble Sort', 'Selection Sort', 'Merge Sort', 'Quick Sort'].map(algo => (
            <button
              key={algo}
              onClick={() => !isRunning && setSelectedAlgo(algo)}
              disabled={isRunning}
              className={\`px-3 py-1.5 rounded-full text-sm transition-all \${
                selectedAlgo === algo 
                  ? 'bg-[#38bdf8] text-[#030712] font-semibold' 
                  : 'bg-white/5 text-[#94a3b8] hover:bg-white/10'
              } \${isRunning ? 'opacity-50 cursor-not-allowed' : ''}\`}
            >
              {algo}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-4">
          <div className="flex flex-col">
            <label className="text-[0.7rem] text-[#94a3b8] mb-1">Speed: {speed}</label>
            <input 
              type="range" 
              min="1" max="5" 
              value={speed} 
              onChange={(e) => setSpeed(parseInt(e.target.value))}
              disabled={isRunning}
              className="w-24"
            />
          </div>
          <button 
            onClick={generateArray} 
            disabled={isRunning}
            className={\`px-4 py-2 rounded-full border border-white/20 text-white text-sm hover:bg-white/5 transition-colors \${isRunning ? 'opacity-50' : ''}\`}
          >
            New Array
          </button>
          <button 
            onClick={handleVisualize} 
            disabled={isRunning}
            className={\`px-6 py-2 rounded-full bg-[#38bdf8] text-[#030712] font-semibold text-sm hover:opacity-90 transition-opacity \${isRunning ? 'opacity-50' : ''}\`}
          >
            Visualize!
          </button>
        </div>
      </div>

      {/* Visualizer Area */}
      <div className="w-full h-[280px] flex items-end justify-center gap-[2px] mt-4">
        {array.map((item, i) => (
          <div
            key={i}
            className="flex-1 rounded-t-sm transition-all duration-100 ease-in-out"
            style={{
              height: \`\${item.value}%\`,
              backgroundColor: getColor(item.state)
            }}
          />
        ))}
      </div>

      {/* Stats Area */}
      <div className="flex flex-wrap justify-between items-center mt-2 px-2">
        <div className="flex gap-6 text-[#94a3b8] font-mono text-sm">
          <span>Comparisons: {comparisons}</span>
          <span>Swaps: {swaps}</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-[#94a3b8] text-sm">Complexity:</span>
          <span className="bg-[#fb923c1a] text-[#fb923c] px-3 py-1 rounded-full text-xs font-semibold">
            {timeComplexities[selectedAlgo]}
          </span>
        </div>
      </div>
    </div>
  )
}

function PathfindingVisualizer() {
  const [grid, setGrid] = useState([]);
  const [mode, setMode] = useState('Draw Walls');
  const [algo, setAlgo] = useState('Dijkstra');
  const [isRunning, setIsRunning] = useState(false);
  const [stats, setStats] = useState({ visited: 0, path: 0 });

  const ROWS = typeof window !== 'undefined' && window.innerWidth < 768 ? 15 : 15;
  const COLS = typeof window !== 'undefined' && window.innerWidth < 768 ? 20 : 35;

  const [startNode, setStartNode] = useState({ row: 7, col: 5 });
  const [endNode, setEndNode] = useState({ row: 7, col: COLS - 6 });
  const [mouseIsPressed, setMouseIsPressed] = useState(false);

  const initGrid = useCallback(() => {
    const initialGrid = [];
    for (let row = 0; row < ROWS; row++) {
      const currentRow = [];
      for (let col = 0; col < COLS; col++) {
        currentRow.push({
          row,
          col,
          isStart: row === startNode.row && col === startNode.col,
          isEnd: row === endNode.row && col === endNode.col,
          isWall: false,
          isVisited: false,
          isPath: false,
          distance: Infinity,
          previousNode: null,
        });
      }
      initialGrid.push(currentRow);
    }
    setGrid(initialGrid);
    setStats({ visited: 0, path: 0 });
  }, [ROWS, COLS, startNode, endNode]);

  useEffect(() => {
    initGrid();
  }, [initGrid]);

  const handleMouseDown = (row, col) => {
    if (isRunning) return;
    setMouseIsPressed(true);
    updateNode(row, col);
  };

  const handleMouseEnter = (row, col) => {
    if (!mouseIsPressed || isRunning) return;
    updateNode(row, col);
  };

  const handleMouseUp = () => {
    setMouseIsPressed(false);
  };

  const updateNode = (row, col) => {
    const newGrid = [...grid];
    const node = newGrid[row][col];
    if (mode === 'Draw Walls' && !node.isStart && !node.isEnd) {
      newGrid[row][col] = { ...node, isWall: !node.isWall };
    } else if (mode === 'Set Start' && !node.isEnd && !node.isWall) {
      newGrid[startNode.row][startNode.col].isStart = false;
      newGrid[row][col].isStart = true;
      setStartNode({ row, col });
    } else if (mode === 'Set End' && !node.isStart && !node.isWall) {
      newGrid[endNode.row][endNode.col].isEnd = false;
      newGrid[row][col].isEnd = true;
      setEndNode({ row, col });
    }
    setGrid(newGrid);
  };

  const clearGrid = () => {
    if (isRunning) return;
    initGrid();
  };

  const clearPath = () => {
    if (isRunning) return;
    const newGrid = grid.map(row => 
      row.map(node => ({ ...node, isVisited: false, isPath: false, distance: Infinity, previousNode: null }))
    );
    setGrid(newGrid);
    setStats({ visited: 0, path: 0 });
  }

  const generateMaze = () => {
    if (isRunning) return;
    clearPath();
    const newGrid = grid.map(row => 
      row.map(node => ({
        ...node,
        isWall: !node.isStart && !node.isEnd && Math.random() < 0.3
      }))
    );
    setGrid(newGrid);
  }

  const getNeighbors = (node, currentGrid) => {
    const neighbors = [];
    const {col, row} = node;
    if (row > 0) neighbors.push(currentGrid[row - 1][col]);
    if (row < ROWS - 1) neighbors.push(currentGrid[row + 1][col]);
    if (col > 0) neighbors.push(currentGrid[row][col - 1]);
    if (col < COLS - 1) neighbors.push(currentGrid[row][col + 1]);
    return neighbors.filter(n => !n.isVisited && !n.isWall);
  }

  const runDijkstra = async () => {
    let currentGrid = JSON.parse(JSON.stringify(grid));
    const start = currentGrid[startNode.row][startNode.col];
    const end = currentGrid[endNode.row][endNode.col];
    start.distance = 0;
    const unvisited = [];
    for(let r of currentGrid) for(let c of r) unvisited.push(c);

    let visitedCount = 0;

    while(unvisited.length) {
      unvisited.sort((a, b) => a.distance - b.distance);
      const closest = unvisited.shift();
      if(closest.isWall) continue;
      if(closest.distance === Infinity) break;
      
      closest.isVisited = true;
      visitedCount++;
      
      if(closest.row !== start.row || closest.col !== start.col) {
        setGrid(prev => {
          const newG = [...prev];
          newG[closest.row] = [...newG[closest.row]];
          newG[closest.row][closest.col] = {...newG[closest.row][closest.col], isVisited: true};
          return newG;
        });
        setStats(s => ({ ...s, visited: visitedCount }));
        await sleep(10);
      }

      if (closest.row === end.row && closest.col === end.col) {
        return animatePath(closest);
      }

      const neighbors = getNeighbors(closest, currentGrid);
      for(let n of neighbors) {
        if(closest.distance + 1 < n.distance) {
          n.distance = closest.distance + 1;
          n.previousNode = closest;
        }
      }
    }
  }

  const animatePath = async (endNode) => {
    let curr = endNode.previousNode;
    const pathNodes = [];
    while(curr && !curr.isStart) {
      pathNodes.push(curr);
      curr = curr.previousNode;
    }
    pathNodes.reverse();

    for(let i=0; i<pathNodes.length; i++) {
      const node = pathNodes[i];
      setGrid(prev => {
        const newG = [...prev];
        newG[node.row] = [...newG[node.row]];
        newG[node.row][node.col] = {...newG[node.row][node.col], isPath: true};
        return newG;
      });
      setStats(s => ({ ...s, path: i + 1 }));
      await sleep(30);
    }
  }

  const handleFindPath = async () => {
    if(isRunning) return;
    setIsRunning(true);
    clearPath();
    if(algo === 'Dijkstra') await runDijkstra();
    // Simplified for demo, BFS/DFS would be similar
    else await runDijkstra(); 
    setIsRunning(false);
  }

  const getCellColor = (node) => {
    if (node.isStart) return '#22c55e';
    if (node.isEnd) return '#ef4444';
    if (node.isPath) return '#fbbf24';
    if (node.isVisited) return 'rgba(167,139,250,0.4)';
    if (node.isWall) return '#1e293b';
    return 'rgba(255,255,255,0.04)';
  }

  return (
    <div className="flex flex-col gap-6 p-6 rounded-2xl bg-white/5 border border-white/10" onMouseUp={handleMouseUp} onMouseLeave={handleMouseUp}>
      
      {/* Controls */}
      <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
        <div className="flex flex-wrap gap-2">
          {['Draw Walls', 'Set Start', 'Set End'].map(m => (
            <button
              key={m}
              onClick={() => !isRunning && setMode(m)}
              disabled={isRunning}
              className={\`px-3 py-1.5 rounded-full text-sm transition-all \${
                mode === m ? 'bg-white/20 text-white font-semibold' : 'bg-white/5 text-[#94a3b8] hover:bg-white/10'
              }\`}
            >
              {m}
            </button>
          ))}
          <div className="w-px h-8 bg-white/10 mx-2" />
          {['Dijkstra', 'BFS'].map(a => (
            <button
              key={a}
              onClick={() => !isRunning && setAlgo(a)}
              disabled={isRunning}
              className={\`px-3 py-1.5 rounded-full text-sm transition-all \${
                algo === a ? 'bg-[#38bdf8] text-[#030712] font-semibold' : 'bg-white/5 text-[#94a3b8] hover:bg-white/10'
              }\`}
            >
              {a}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-3">
          <button onClick={clearGrid} disabled={isRunning} className="px-4 py-2 rounded-full border border-white/20 text-white text-sm hover:bg-white/5">Clear</button>
          <button onClick={generateMaze} disabled={isRunning} className="px-4 py-2 rounded-full border border-white/20 text-white text-sm hover:bg-white/5">Maze</button>
          <button onClick={handleFindPath} disabled={isRunning} className="px-6 py-2 rounded-full bg-[#38bdf8] text-[#030712] font-semibold text-sm hover:opacity-90">Find Path</button>
        </div>
      </div>

      {/* Grid */}
      <div 
        className="w-full overflow-x-auto select-none mt-2 flex justify-center"
        onDragStart={(e) => e.preventDefault()}
      >
        <div className="flex flex-col gap-[1px] bg-white/10 p-[1px] rounded-sm">
          {grid.map((row, rIdx) => (
            <div key={rIdx} className="flex gap-[1px]">
              {row.map((node, cIdx) => (
                <div
                  key={cIdx}
                  onMouseDown={() => handleMouseDown(node.row, node.col)}
                  onMouseEnter={() => handleMouseEnter(node.row, node.col)}
                  className="w-5 h-5 sm:w-6 sm:h-6 transition-colors duration-200"
                  style={{
                    backgroundColor: getCellColor(node),
                  }}
                />
              ))}
            </div>
          ))}
        </div>
      </div>

      <div className="flex justify-between items-center px-4 font-mono text-[#94a3b8] text-sm">
        <span>Nodes visited: {stats.visited}</span>
        <span>Path length: {stats.path}</span>
      </div>
    </div>
  )
}

function DataStructuresVisualizer() {
  const [subTab, setSubTab] = useState('Stack');
  const [stack, setStack] = useState(['A', 'B', 'C']);
  const [queue, setQueue] = useState(['1', '2', '3']);
  const [linkedList, setLinkedList] = useState(['Node 1', 'Node 2']);
  const [inputVal, setInputVal] = useState('');
  const [message, setMessage] = useState('');

  const showMessage = (msg) => {
    setMessage(msg);
    setTimeout(() => setMessage(''), 2000);
  }

  const handlePush = () => {
    if(!inputVal) return;
    if(stack.length >= 6) return showMessage("Stack Overflow!");
    setStack([inputVal, ...stack]);
    setInputVal('');
  }
  const handlePop = () => {
    if(stack.length === 0) return showMessage("Stack Underflow!");
    setStack(stack.slice(1));
  }

  const handleEnqueue = () => {
    if(!inputVal) return;
    if(queue.length >= 6) return showMessage("Queue Full!");
    setQueue([...queue, inputVal]);
    setInputVal('');
  }
  const handleDequeue = () => {
    if(queue.length === 0) return showMessage("Queue Empty!");
    setQueue(queue.slice(1));
  }

  const handleAddNode = () => {
    if(!inputVal) return;
    if(linkedList.length >= 5) return showMessage("List too long for demo");
    setLinkedList([...linkedList, inputVal]);
    setInputVal('');
  }
  const handleRemoveHead = () => {
    if(linkedList.length === 0) return showMessage("List Empty");
    setLinkedList(linkedList.slice(1));
  }

  return (
    <div className="flex flex-col gap-6 p-6 rounded-2xl bg-white/5 border border-white/10 relative">
      <div className="flex gap-2">
        {['Stack', 'Queue', 'Linked List'].map(t => (
          <button
            key={t}
            onClick={() => setSubTab(t)}
            className={\`px-4 py-2 rounded-full text-sm transition-all \${
              subTab === t ? 'bg-[#38bdf826] border border-[#38bdf8] text-[#38bdf8]' : 'text-[#94a3b8] hover:bg-white/10'
            }\`}
          >
            {t}
          </button>
        ))}
      </div>

      <div className="flex gap-2 items-center">
        <input
          type="text"
          value={inputVal}
          onChange={(e) => setInputVal(e.target.value)}
          placeholder="Value..."
          className="bg-white/5 border border-white/20 text-white rounded-lg px-4 py-2 w-32 focus:outline-none focus:border-[#38bdf8]"
          maxLength={6}
        />
        {subTab === 'Stack' && (
          <>
            <button onClick={handlePush} className="px-4 py-2 rounded-lg bg-[#38bdf8] text-[#030712] font-semibold">Push</button>
            <button onClick={handlePop} className="px-4 py-2 rounded-lg border border-white/20 text-white">Pop</button>
          </>
        )}
        {subTab === 'Queue' && (
          <>
            <button onClick={handleEnqueue} className="px-4 py-2 rounded-lg bg-[#38bdf8] text-[#030712] font-semibold">Enqueue</button>
            <button onClick={handleDequeue} className="px-4 py-2 rounded-lg border border-white/20 text-white">Dequeue</button>
          </>
        )}
        {subTab === 'Linked List' && (
          <>
            <button onClick={handleAddNode} className="px-4 py-2 rounded-lg bg-[#38bdf8] text-[#030712] font-semibold">Add</button>
            <button onClick={handleRemoveHead} className="px-4 py-2 rounded-lg border border-white/20 text-white">Remove</button>
          </>
        )}
      </div>

      <div className="w-full h-[350px] flex items-center justify-center bg-[#0a0f1a] rounded-xl border border-white/5 overflow-hidden p-8 relative">
        <AnimatePresence mode="popLayout">
          {message && (
            <motion.div 
              initial={{ opacity: 0, y: -20 }} 
              animate={{ opacity: 1, y: 0 }} 
              exit={{ opacity: 0 }} 
              className="absolute top-4 bg-[#ef4444] text-white px-4 py-1 rounded-full text-sm z-10"
            >
              {message}
            </motion.div>
          )}
        </AnimatePresence>

        {subTab === 'Stack' && (
          <div className="flex flex-col-reverse justify-end w-[200px] h-full border-x-4 border-b-4 border-white/20 rounded-b-xl p-2 gap-2">
            <AnimatePresence>
              {[...stack].reverse().map((item, i) => (
                <motion.div
                  key={\`\${item}-\${i}\`}
                  initial={{ opacity: 0, y: -50 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -50 }}
                  className="w-full h-[50px] bg-[#38bdf81a] border border-[#38bdf84d] flex items-center justify-center rounded-lg"
                >
                  <span className="text-white font-semibold text-lg">{item}</span>
                </motion.div>
              ))}
            </AnimatePresence>
            {stack.length === 0 && <span className="text-white/20 m-auto">Empty Stack</span>}
          </div>
        )}

        {subTab === 'Queue' && (
          <div className="flex items-center w-full h-[100px] border-y-4 border-white/20 p-2 gap-2 overflow-x-auto relative">
            <AnimatePresence>
              {queue.map((item, i) => (
                <motion.div
                  key={\`\${item}-\${i}\`}
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -50 }}
                  className="min-w-[80px] h-[60px] bg-[#fb923c1a] border border-[#fb923c4d] flex items-center justify-center rounded-lg shrink-0"
                >
                  <span className="text-white font-semibold text-lg">{item}</span>
                </motion.div>
              ))}
            </AnimatePresence>
            {queue.length === 0 && <span className="text-white/20 m-auto absolute left-1/2 -translate-x-1/2">Empty Queue</span>}
            {queue.length > 0 && (
              <>
                <div className="absolute top-[-25px] left-4 text-[#94a3b8] text-xs font-mono">Front ↓</div>
                <div className="absolute bottom-[-25px] right-4 text-[#94a3b8] text-xs font-mono">↑ Rear</div>
              </>
            )}
          </div>
        )}

        {subTab === 'Linked List' && (
          <div className="flex items-center flex-wrap gap-2 w-full h-full p-4 overflow-auto">
            <AnimatePresence>
              {linkedList.map((item, i) => (
                <motion.div
                  key={\`\${item}-\${i}\`}
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.5 }}
                  className="flex items-center"
                >
                  <div className="min-w-[70px] h-[70px] bg-[#34d3991a] border border-[#34d3994d] rounded-full flex items-center justify-center">
                    <span className="text-white font-semibold text-sm truncate px-2">{item}</span>
                  </div>
                  <div className="text-[#34d399] mx-2 text-xl font-bold">→</div>
                </motion.div>
              ))}
            </AnimatePresence>
            <motion.div layout className="min-w-[60px] h-[40px] bg-white/5 border border-white/20 rounded-lg flex items-center justify-center text-white/50 font-mono text-sm">
              null
            </motion.div>
          </div>
        )}
      </div>
    </div>
  )
}
`

fs.writeFileSync('components/sections/DSASection.jsx', content);
