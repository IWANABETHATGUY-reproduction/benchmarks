import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3058 } from '../c30/c3058';
import { Component3059 } from '../c30/c3059';
import { Component3060 } from '../c30/c3060';

interface Item1019<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1019 { Compact, Expanded, Hidden }

export interface Component1019Props extends BaseProps {
  label?: string;
  initialMode?: Mode1019;
  children?: ReactNode;
}

function computeItems1019(seed: number, size: number): Item1019[] {
  const items: Item1019[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 456) % 997 });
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

export function Component1019({ id, depth, className, onSelect, label = 'Component 1019', initialMode = Mode1019.Compact }: Component1019Props) {
  const [mode, setMode] = useState<Mode1019>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1019(456, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1019.Compact ? Mode1019.Expanded : Mode1019.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1019.Hidden) return null;

  return (
    <section className={classNames('component-1019', className, mode === Mode1019.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1019.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3058 id={id + '-3058'} depth={depth + 1} onSelect={onSelect} />
        <Component3059 id={id + '-3059'} depth={depth + 1} onSelect={onSelect} />
        <Component3060 id={id + '-3060'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
