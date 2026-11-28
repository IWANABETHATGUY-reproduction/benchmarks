import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2155 } from '../c21/c2155';
import { Component2156 } from '../c21/c2156';
import { Component2157 } from '../c21/c2157';

interface Item718<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode718 { Compact, Expanded, Hidden }

export interface Component718Props extends BaseProps {
  label?: string;
  initialMode?: Mode718;
  children?: ReactNode;
}

function computeItems718(seed: number, size: number): Item718[] {
  const items: Item718[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 222) % 997 });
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

export function Component718({ id, depth, className, onSelect, label = 'Component 718', initialMode = Mode718.Compact }: Component718Props) {
  const [mode, setMode] = useState<Mode718>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems718(222, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode718.Compact ? Mode718.Expanded : Mode718.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode718.Hidden) return null;

  return (
    <section className={classNames('component-718', className, mode === Mode718.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode718.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2155 id={id + '-2155'} depth={depth + 1} onSelect={onSelect} />
        <Component2156 id={id + '-2156'} depth={depth + 1} onSelect={onSelect} />
        <Component2157 id={id + '-2157'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
