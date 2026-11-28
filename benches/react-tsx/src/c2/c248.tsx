import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component745 } from '../c7/c745';
import { Component746 } from '../c7/c746';
import { Component747 } from '../c7/c747';

interface Item248<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode248 { Compact, Expanded, Hidden }

export interface Component248Props extends BaseProps {
  label?: string;
  initialMode?: Mode248;
  children?: ReactNode;
}

function computeItems248(seed: number, size: number): Item248[] {
  const items: Item248[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 65) % 997 });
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

export function Component248({ id, depth, className, onSelect, label = 'Component 248', initialMode = Mode248.Compact }: Component248Props) {
  const [mode, setMode] = useState<Mode248>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems248(65, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode248.Compact ? Mode248.Expanded : Mode248.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode248.Hidden) return null;

  return (
    <section className={classNames('component-248', className, mode === Mode248.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode248.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component745 id={id + '-745'} depth={depth + 1} onSelect={onSelect} />
        <Component746 id={id + '-746'} depth={depth + 1} onSelect={onSelect} />
        <Component747 id={id + '-747'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
