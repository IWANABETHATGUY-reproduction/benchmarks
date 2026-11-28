import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4984 } from '../c49/c4984';
import { Component4985 } from '../c49/c4985';
import { Component4986 } from '../c49/c4986';

interface Item1661<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1661 { Compact, Expanded, Hidden }

export interface Component1661Props extends BaseProps {
  label?: string;
  initialMode?: Mode1661;
  children?: ReactNode;
}

function computeItems1661(seed: number, size: number): Item1661[] {
  const items: Item1661[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 233) % 997 });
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

export function Component1661({ id, depth, className, onSelect, label = 'Component 1661', initialMode = Mode1661.Compact }: Component1661Props) {
  const [mode, setMode] = useState<Mode1661>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1661(233, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1661.Compact ? Mode1661.Expanded : Mode1661.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1661.Hidden) return null;

  return (
    <section className={classNames('component-1661', className, mode === Mode1661.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1661.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4984 id={id + '-4984'} depth={depth + 1} onSelect={onSelect} />
        <Component4985 id={id + '-4985'} depth={depth + 1} onSelect={onSelect} />
        <Component4986 id={id + '-4986'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
