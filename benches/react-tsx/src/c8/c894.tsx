import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2683 } from '../c26/c2683';
import { Component2684 } from '../c26/c2684';
import { Component2685 } from '../c26/c2685';

interface Item894<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode894 { Compact, Expanded, Hidden }

export interface Component894Props extends BaseProps {
  label?: string;
  initialMode?: Mode894;
  children?: ReactNode;
}

function computeItems894(seed: number, size: number): Item894[] {
  const items: Item894[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 374) % 997 });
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

export function Component894({ id, depth, className, onSelect, label = 'Component 894', initialMode = Mode894.Compact }: Component894Props) {
  const [mode, setMode] = useState<Mode894>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems894(374, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode894.Compact ? Mode894.Expanded : Mode894.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode894.Hidden) return null;

  return (
    <section className={classNames('component-894', className, mode === Mode894.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode894.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2683 id={id + '-2683'} depth={depth + 1} onSelect={onSelect} />
        <Component2684 id={id + '-2684'} depth={depth + 1} onSelect={onSelect} />
        <Component2685 id={id + '-2685'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
