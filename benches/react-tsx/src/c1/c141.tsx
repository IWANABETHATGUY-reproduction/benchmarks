import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component424 } from '../c4/c424';
import { Component425 } from '../c4/c425';
import { Component426 } from '../c4/c426';

interface Item141<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode141 { Compact, Expanded, Hidden }

export interface Component141Props extends BaseProps {
  label?: string;
  initialMode?: Mode141;
  children?: ReactNode;
}

function computeItems141(seed: number, size: number): Item141[] {
  const items: Item141[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 159) % 997 });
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

export function Component141({ id, depth, className, onSelect, label = 'Component 141', initialMode = Mode141.Compact }: Component141Props) {
  const [mode, setMode] = useState<Mode141>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems141(159, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode141.Compact ? Mode141.Expanded : Mode141.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode141.Hidden) return null;

  return (
    <section className={classNames('component-141', className, mode === Mode141.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode141.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component424 id={id + '-424'} depth={depth + 1} onSelect={onSelect} />
        <Component425 id={id + '-425'} depth={depth + 1} onSelect={onSelect} />
        <Component426 id={id + '-426'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
