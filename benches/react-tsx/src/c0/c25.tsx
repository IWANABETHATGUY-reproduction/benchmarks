import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component76 } from './c76';
import { Component77 } from './c77';
import { Component78 } from './c78';

interface Item25<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode25 { Compact, Expanded, Hidden }

export interface Component25Props extends BaseProps {
  label?: string;
  initialMode?: Mode25;
  children?: ReactNode;
}

function computeItems25(seed: number, size: number): Item25[] {
  const items: Item25[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 798) % 997 });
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

export function Component25({ id, depth, className, onSelect, label = 'Component 25', initialMode = Mode25.Compact }: Component25Props) {
  const [mode, setMode] = useState<Mode25>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems25(798, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode25.Compact ? Mode25.Expanded : Mode25.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode25.Hidden) return null;

  return (
    <section className={classNames('component-25', className, mode === Mode25.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode25.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component76 id={id + '-76'} depth={depth + 1} onSelect={onSelect} />
        <Component77 id={id + '-77'} depth={depth + 1} onSelect={onSelect} />
        <Component78 id={id + '-78'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
