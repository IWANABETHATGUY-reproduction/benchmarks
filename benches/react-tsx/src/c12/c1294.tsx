import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3883 } from '../c38/c3883';
import { Component3884 } from '../c38/c3884';
import { Component3885 } from '../c38/c3885';

interface Item1294<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1294 { Compact, Expanded, Hidden }

export interface Component1294Props extends BaseProps {
  label?: string;
  initialMode?: Mode1294;
  children?: ReactNode;
}

function computeItems1294(seed: number, size: number): Item1294[] {
  const items: Item1294[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 962) % 997 });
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

export function Component1294({ id, depth, className, onSelect, label = 'Component 1294', initialMode = Mode1294.Compact }: Component1294Props) {
  const [mode, setMode] = useState<Mode1294>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1294(962, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1294.Compact ? Mode1294.Expanded : Mode1294.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1294.Hidden) return null;

  return (
    <section className={classNames('component-1294', className, mode === Mode1294.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1294.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3883 id={id + '-3883'} depth={depth + 1} onSelect={onSelect} />
        <Component3884 id={id + '-3884'} depth={depth + 1} onSelect={onSelect} />
        <Component3885 id={id + '-3885'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
