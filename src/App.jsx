import { useState } from 'react';
import './App.css';

function App() {
    // 书籍数组
    const [books, setBooks] = useState([
        {
            id: 1,
            name: "三国志",
            price: 60,
            category: "历史",
            description: "讲述三国时期的历史"
        },
        {
            id: 2,
            name: "西游记",
            price: 70,
            category: "小说",
            description: "讲述唐三藏西天取经的故事"
        },
        {
            id: 3,
            name: "本草纲目",
            price: 80,
            category: "医学",
            description: "总结了中国古代的药物学成就"
        },
        {
            id: 4,
            name: "金融人工智能",
            price: 90,
            category: "科技",
            description: "介绍人工智能技术在金融数据分析中的应用"
        },
        {
            id: 5,
            name: "贝聿铭传",
            price: 100,
            category: "传记",
            description: "讲述贝聿铭的传奇人生历程"
        }
    ]);


    const [showAddModal, setShowAddModal] = useState(false);
    const [showEditModal, setShowEditModal] = useState(false);
    const [currentBook, setCurrentBook] = useState(null);
    const [nextId, setNextId] = useState(4);


    const [formData, setFormData] = useState({
        name: "",
        price: "",
        category: "",
        description: ""
    });


    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: name === 'price' ? parseFloat(value) : value
        }));
    };


    const openAddModal = () => {
        setFormData({ name: "", price: "", category: "", description: "" });
        setShowAddModal(true);
    };


    const openEditModal = (book) => {
        setCurrentBook(book);
        setFormData({
            name: book.name,
            price: book.price,
            category: book.category,
            description: book.description
        });
        setShowEditModal(true);
    };

    // 添加
    const addBook = () => {
        if (!formData.name || !formData.price || !formData.category) return;

        const newBook = {
            id: nextId,
            ...formData
        };

        setBooks(prev => [...prev, newBook]);
        setNextId(prev => prev + 1);
        setShowAddModal(false);
    };

    // 更新
    const updateBook = () => {
        if (!formData.name || !formData.price || !formData.category) return;

        setBooks(prev => prev.map(book =>
            book.id === currentBook.id ? { ...currentBook, ...formData } : book
        ));
        setShowEditModal(false);
    };

    // 删除
    const deleteBook = (id) => {
        setBooks(prev => prev.filter(book => book.id !== id));
        setShowEditModal(false);
    };

    // 从列表中删除
    const deleteFromList = (id) => {
        setBooks(prev => prev.filter(book => book.id !== id));
    };

    return (
        <div className="app-container">
            <header>
                <h1>在线书店</h1>
            </header>
            {/* <button className="add-btn" onClick={openAddModal}>添加书籍</button> */}

            <main>
                <div className="books-container">
                    <button className="add-btn" onClick={openAddModal}>添加书籍</button>

                    {books.length === 0 ? (
                        <p className="no-books">No books available. Add your first book!</p>
                    ) : (
                        books.map(book => (
                            <div key={book.id} className="book-card" onClick={() => openEditModal(book)}>
                                <div className="book-info">
                                    <h3 className="book-title">{book.name}</h3>
                                    <p className="book-price">{book.price}</p>
                                    <p className="book-category">{book.category}</p>
                                </div>
                                <button
                                    className="delete-btn"
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        deleteFromList(book.id);
                                    }}
                                >
                                    删除
                                </button>
                            </div>
                        ))
                    )}
                </div>
            </main>


            {showAddModal && (
                <div className="modal-overlay">
                    <div className="modal">
                        <h2>添加书籍</h2>
                        <div className="form-group">
                            <label>名称</label>
                            <input
                                type="text"
                                name="name"
                                value={formData.name}
                                onChange={handleInputChange}
                                required
                            />
                        </div>
                        <div className="form-group">
                            <label>价格</label>
                            <input
                                type="number"
                                name="price"
                                step="0.01"
                                min="0"
                                value={formData.price}
                                onChange={handleInputChange}
                                required
                            />
                        </div>
                        <div className="form-group">
                            <label>类别</label>
                            <input
                                type="text"
                                name="category"
                                value={formData.category}
                                onChange={handleInputChange}
                                required
                            />
                        </div>
                        <div className="form-group">
                            <label>描述</label>
                            <textarea
                                name="description"
                                value={formData.description}
                                onChange={handleInputChange}
                            />
                        </div>
                        <div className="modal-buttons">
                            <button className="cancel-btn" onClick={() => setShowAddModal(false)}>取消</button>
                            <button className="save-btn" onClick={addBook}>添加</button>
                        </div>
                    </div>
                </div>
            )}


            {showEditModal && currentBook && (
                <div className="modal-overlay">
                    <div className="modal">
                        <h2>编辑书籍信息</h2>
                        <div className="form-group">
                            <label>名称</label>
                            <input
                                type="text"
                                name="name"
                                value={formData.name}
                                onChange={handleInputChange}
                                required
                            />
                        </div>
                        <div className="form-group">
                            <label>价格</label>
                            <input
                                type="number"
                                name="price"
                                step="0.01"
                                min="0"
                                value={formData.price}
                                onChange={handleInputChange}
                                required
                            />
                        </div>
                        <div className="form-group">
                            <label>类别</label>
                            <input
                                type="text"
                                name="category"
                                value={formData.category}
                                onChange={handleInputChange}
                                required
                            />
                        </div>
                        <div className="form-group">
                            <label>描述</label>
                            <textarea
                                name="description"
                                value={formData.description}
                                onChange={handleInputChange}
                            />
                        </div>
                        <div className="modal-buttons">
                            <button className="delete-btn" onClick={() => deleteBook(currentBook.id)}>删除</button>
                            <button className="cancel-btn" onClick={() => setShowEditModal(false)}>取消</button>
                            <button className="save-btn" onClick={updateBook}>保存</button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

export default App;
