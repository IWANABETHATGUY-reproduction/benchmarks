import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2767 } from '../c27/c2767';
import { Component2768 } from '../c27/c2768';
import { Component2769 } from '../c27/c2769';

interface Item922<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode922 { Compact, Expanded, Hidden }

export interface Component922Props extends BaseProps {
  label?: string;
  initialMode?: Mode922;
  children?: ReactNode;
}

function computeItems922(seed: number, size: number): Item922[] {
  const items: Item922[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 504) % 997 });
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

export function Component922({ id, depth, className, onSelect, label = 'Component 922', initialMode = Mode922.Compact }: Component922Props) {
  const [mode, setMode] = useState<Mode922>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems922(504, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode922.Compact ? Mode922.Expanded : Mode922.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode922.Hidden) return null;

  return (
    <section className={classNames('component-922', className, mode === Mode922.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode922.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2767 id={id + '-2767'} depth={depth + 1} onSelect={onSelect} />
        <Component2768 id={id + '-2768'} depth={depth + 1} onSelect={onSelect} />
        <Component2769 id={id + '-2769'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
