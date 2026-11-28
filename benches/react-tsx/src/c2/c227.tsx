import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component682 } from '../c6/c682';
import { Component683 } from '../c6/c683';
import { Component684 } from '../c6/c684';

interface Item227<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode227 { Compact, Expanded, Hidden }

export interface Component227Props extends BaseProps {
  label?: string;
  initialMode?: Mode227;
  children?: ReactNode;
}

function computeItems227(seed: number, size: number): Item227[] {
  const items: Item227[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 674) % 997 });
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

export function Component227({ id, depth, className, onSelect, label = 'Component 227', initialMode = Mode227.Compact }: Component227Props) {
  const [mode, setMode] = useState<Mode227>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems227(674, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode227.Compact ? Mode227.Expanded : Mode227.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode227.Hidden) return null;

  return (
    <section className={classNames('component-227', className, mode === Mode227.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode227.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component682 id={id + '-682'} depth={depth + 1} onSelect={onSelect} />
        <Component683 id={id + '-683'} depth={depth + 1} onSelect={onSelect} />
        <Component684 id={id + '-684'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
