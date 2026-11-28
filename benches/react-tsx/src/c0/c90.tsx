import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component271 } from '../c2/c271';
import { Component272 } from '../c2/c272';
import { Component273 } from '../c2/c273';

interface Item90<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode90 { Compact, Expanded, Hidden }

export interface Component90Props extends BaseProps {
  label?: string;
  initialMode?: Mode90;
  children?: ReactNode;
}

function computeItems90(seed: number, size: number): Item90[] {
  const items: Item90[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 289) % 997 });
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

export function Component90({ id, depth, className, onSelect, label = 'Component 90', initialMode = Mode90.Compact }: Component90Props) {
  const [mode, setMode] = useState<Mode90>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems90(289, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode90.Compact ? Mode90.Expanded : Mode90.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode90.Hidden) return null;

  return (
    <section className={classNames('component-90', className, mode === Mode90.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode90.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component271 id={id + '-271'} depth={depth + 1} onSelect={onSelect} />
        <Component272 id={id + '-272'} depth={depth + 1} onSelect={onSelect} />
        <Component273 id={id + '-273'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
