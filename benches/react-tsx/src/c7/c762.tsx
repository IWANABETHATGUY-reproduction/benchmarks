import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2287 } from '../c22/c2287';
import { Component2288 } from '../c22/c2288';
import { Component2289 } from '../c22/c2289';

interface Item762<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode762 { Compact, Expanded, Hidden }

export interface Component762Props extends BaseProps {
  label?: string;
  initialMode?: Mode762;
  children?: ReactNode;
}

function computeItems762(seed: number, size: number): Item762[] {
  const items: Item762[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 26) % 997 });
  }
  return items;
}

function statusLabel(status: Status): string {
  switch (status) {
    case Status.Idle: return 'Idle';
    case Status.Loading: return 'Loading…';
    case Status.Ready: return 'Ready';
    case Status.Error: return 'Error';
    default: return assertNever(status);
  }
}

export function Component762({ id, depth, className, onSelect, label = 'Component 762', initialMode = Mode762.Compact }: Component762Props) {
  const [mode, setMode] = useState<Mode762>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems762(26, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode762.Compact ? Mode762.Expanded : Mode762.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode762.Hidden) return null;

  return (
    <section className={classNames('component-762', className, mode === Mode762.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode762.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2287 id={id + '-2287'} depth={depth + 1} onSelect={onSelect} />
        <Component2288 id={id + '-2288'} depth={depth + 1} onSelect={onSelect} />
        <Component2289 id={id + '-2289'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
