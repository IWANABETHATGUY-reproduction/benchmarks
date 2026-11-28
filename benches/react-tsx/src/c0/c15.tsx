import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component46 } from './c46';
import { Component47 } from './c47';
import { Component48 } from './c48';

interface Item15<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode15 { Compact, Expanded, Hidden }

export interface Component15Props extends BaseProps {
  label?: string;
  initialMode?: Mode15;
  children?: ReactNode;
}

function computeItems15(seed: number, size: number): Item15[] {
  const items: Item15[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 154) % 997 });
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

export function Component15({ id, depth, className, onSelect, label = 'Component 15', initialMode = Mode15.Compact }: Component15Props) {
  const [mode, setMode] = useState<Mode15>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems15(154, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode15.Compact ? Mode15.Expanded : Mode15.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode15.Hidden) return null;

  return (
    <section className={classNames('component-15', className, mode === Mode15.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode15.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component46 id={id + '-46'} depth={depth + 1} onSelect={onSelect} />
        <Component47 id={id + '-47'} depth={depth + 1} onSelect={onSelect} />
        <Component48 id={id + '-48'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
